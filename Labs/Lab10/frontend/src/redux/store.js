import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import taskReducer from "./taskSlice";

const store = configureStore({
    reducer: {
        auth: authReducer,
        tasks: taskReducer
    }
});

store.subscribe(() => {
    const state = store.getState();

    console.log("Redux state updated:", {
        isAuthenticated: state.auth.isAuthenticated,
        user: state.auth.user,
        tasks: state.tasks.tasks
    });
});

export default store;
