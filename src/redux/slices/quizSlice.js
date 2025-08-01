import { createSlice } from '@reduxjs/toolkit';
import { questions } from '../../../../data/question';
const initialState = {
    currentIndex: 0,
    answers: [],
    quizStarted: false,
    quizEnded: false,
}

const quizSlice = createSlice({
    name: 'quiz',
    initialState,
    reducers: {
        startQuiz: (state) => {
            state.quizStarted = true;
            state.quizEnded = false;
            state.currentIndex = 0;
            state.answers = [];
        },
        answerQuestion(state, action) {
            const isCorrect = action.payload === questions[state.currentIndex].correctAnswer;
            state.answers.push(isCorrect);
        },
        nextQuestion(state) {
            if (state.currentIndex + 1 < questions.length) {
                state.currentIndex += 1;
            } else {
                state.quizEnded = true;
            }
        },
        restartQuiz(state) {
            Object.assign(state, initialState);
        },
    }
})

export const { startQuiz, answerQuestion, nextQuestion, restartQuiz } = quizSlice.actions;

export default quizSlice.reducer;