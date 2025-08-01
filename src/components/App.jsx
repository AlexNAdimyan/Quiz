import { useSelector } from 'react-redux';
import StartScreen from './StartScreen';
import QuestionScreen from './QuestionScreen';
import ResultScreen from './ResultScreen';

export default function App() {
  const { quizStarted, quizEnded } = useSelector((state) => state.quiz);

  if (!quizStarted) return <StartScreen />;
  if (quizEnded) return <ResultScreen />;
  return <QuestionScreen />;
}