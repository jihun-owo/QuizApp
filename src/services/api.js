import { quizData as fallbackData } from '../data/quizData';

const fetchQuizData = async (category, difficulty) => {
  const url = `https://opentdb.com/api.php?amount=10&category=${category}&difficulty=${difficulty}&type=multiple&encode=url3986`;
  const response = await fetch(url);
  const data = await response.json();
  if (data.response_code !== 0) throw new Error('API fetch failed');
  
  return data.results.map(item => ({
    question: decodeURIComponent(item.question),
    correct_answer: decodeURIComponent(item.correct_answer),
    incorrect_answers: item.incorrect_answers.map(ans => decodeURIComponent(ans)),
  }));
};

const translateBlock = async (text) => {
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=ko&dt=t&q=${encodeURIComponent(text)}`;
  const res = await fetch(url);
  const data = await res.json();
  return data[0].map(item => item[0]).join('');
};

export const loadQuizFlow = async (category, difficulty, onProgress) => {
  try {
    onProgress('퀴즈 문제를 가져오는 중...');
    let rawQuestions;
    try {
      rawQuestions = await fetchQuizData(category, difficulty);
    } catch (apiErr) {
      console.warn("API Fail:", apiErr);
      return { data: fallbackData, mode: 'fallback3' }; // Built-in Korean Quiz fallback
    }

    onProgress('한국어로 번역중...');
    try {
      const payload = rawQuestions.map(q => 
        q.question + '\n' + q.correct_answer + '\n' + q.incorrect_answers.join('\n')
      ).join('\n\n---DELIM---\n\n');

      const translated = await translateBlock(payload);
      
      const splitBlocks = translated.split(/---DELIM---|--- DELIM ---/g).map(b => b.trim());

      if (splitBlocks.length < rawQuestions.length) {
        throw new Error('Translation chunk mismatch');
      }

      const finalData = rawQuestions.map((q, idx) => {
        const lines = splitBlocks[idx].split('\n').map(l => l.trim()).filter(l => l);
        
        const originalOptions = [q.correct_answer, ...q.incorrect_answers];
        const transOptions = lines.slice(1, 5) || originalOptions;
        
        const qText = lines[0] || q.question;

        const optionObjects = originalOptions.map((orig, i) => ({ orig, trans: transOptions[i] || orig }));
        const shuffled = optionObjects.sort(() => Math.random() - 0.5);
        const answerIdx = shuffled.findIndex(o => o.orig === q.correct_answer);
        
        return {
          question: qText,
          options: shuffled.map(o => o.trans),
          answer: answerIdx,
          explanation: 'OpenTDB API 문제 (해설 미제공)',
          originalText: {
            question: q.question,
            options: shuffled.map(o => o.orig),
            answer: answerIdx,
            correct_answer: q.correct_answer
          }
        };
      });

      return { data: finalData, mode: 'normal' };
    } catch (transErr) {
      console.warn("Translation Fail:", transErr);
      
      const fallbackToEnglish = rawQuestions.map(q => {
        const originalOptions = [q.correct_answer, ...q.incorrect_answers];
        const shuffled = originalOptions.sort(() => Math.random() - 0.5);
        const answerIdx = shuffled.findIndex(o => o === q.correct_answer);
        return {
          question: q.question,
          options: shuffled,
          answer: answerIdx,
          explanation: 'OpenTDB API 문제 (해설 미제공)',
          originalText: null
        };
      });
      return { data: fallbackToEnglish, mode: 'fallback2' };
    }

  } catch (err) {
    console.error("General Error", err);
    return { data: fallbackData, mode: 'fallback3' };
  }
};
