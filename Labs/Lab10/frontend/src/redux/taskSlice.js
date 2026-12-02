import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
    tasks: []
};

const taskSlice = createSlice({
    name: "tasks",
    initialState,
    reducers: {
        addTask: {
            reducer: (state, action) => {
                state.tasks.push(action.payload);
            },
            prepare: (title) => ({
                payload: {
                    id: nanoid(),
                    title,
                    completed: false
                }
            })
        },
        toggleTask: (state, action) => {
            const task = state.tasks.find(
                (task) => task.id === action.payload
            );

            if (task) {
                task.completed = !task.completed;
            }
        },
        deleteTask: (state, action) => {
            state.tasks = state.tasks.filter(
                (task) => task.id !== action.payload
            );
        },
        clearTasks: (state) => {
            state.tasks = [];
        }
    }
});

export const {
    addTask,
    toggleTask,
    deleteTask,
    clearTasks
} = taskSlice.actions;

export default taskSlice.reducer;
