import { useDispatch, useSelector } from 'react-redux';
import { answerQuestion, nextQuestion } from '../redux/slices/quizSlice';
import { questions } from '../../../data/question';// Assuming you have a questions data file
import { useState } from 'react';

export default function QuestionScreen() {
  const { currentIndex, answers } = useSelector((state) => state.quiz);
  const question = questions[currentIndex];
  const dispatch = useDispatch();
  const [selected, setSelected] = useState(null);

  const handleAnswer = (option) => {
    if (selected) return;
    setSelected(option);
    dispatch(answerQuestion(option));
  };

  return (
    <div className="max-w-xl mx-auto mt-10 text-center">
      <h2 className="text-xl font-semibold mb-6">{question.question}</h2>
      <div className="grid gap-3">
        {question.options.map((opt, index) => {
          const isCorrect = opt === question.correctAnswer;
          const isSelected = opt === selected;
          return (
            <button
              key={index}
              className={`border rounded py-2 ${
                selected
                  ? isCorrect
                    ? 'bg-green-300'
                    : isSelected
                    ? 'bg-red-300'
                    : ''
                  : 'hover:bg-gray-100'
              }`}
              onClick={() => handleAnswer(opt)}
            >
              {opt}
            </button>
          );
        })}
      </div>
      {selected && (
        <button
          className="mt-6 bg-blue-500 text-white px-4 py-2 rounded"
          onClick={() => {
            setSelected(null);
            dispatch(nextQuestion());
          }}
        >
          Следующий вопрос
        </button>
      )}
    </div>
  );
}