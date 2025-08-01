import { useDispatch } from "react-redux";
import { startQuiz } from "../redux/slices/quizSlice";


export default function StartScreen() {
    const dispatch = useDispatch();

    return (
        <div className="text-center mt-20">
            <h1 className="text-3xl font-bold mb-4">Викторина по программированию</h1>
                <button
                    className="bg-blue-500 text-white px-4 py-2 rounded"
                    onClick={() => dispatch(startQuiz())}
                >
                Начать викторину
            </button>
        </div>
    )
}