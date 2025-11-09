import { configureStore } from "@reduxjs/toolkit";
import todosReducer from "./todoSlice";

const store = configureStore({
    // is used for how to manage or update the state
    reducer: {
        todos : todosReducer
    }
});

export default store;