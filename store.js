// Main store file (Almari)

import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "../reducers/todo-reducer/todo-reducer";

const apnaStore = configureStore({
    reducer: {
        todoReducerState: todoReducer
    }
});

export default apnaStore;