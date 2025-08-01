import { useDispatch, useSelector } from 'react-redux';
import { restartQuiz } from '../redux/slices/quizSlice';

export default function ResultScreen() {
  const dispatch = useDispatch();
  const answers = useSelector((state) => state.quiz.answers);
  const correctCount = answers.filter(Boolean).length;

  return (
    <div className="text-center mt-20">
      <h2 className="text-2xl font-bold mb-4">Результат</h2>
      <p className="mb-4">Правильных ответов: {correctCount} из {answers.length}</p>
      <button
        className="bg-green-500 text-white px-4 py-2 rounded"
        onClick={() => dispatch(restartQuiz())}
      >
        Пройти заново
      </button>
    </div>
  );
}
