import { createSlice } from "@reduxjs/toolkit";

const initialStates = {
    todoItems: ['ahmed', 'taha', 'shahzaib'],
    authSession: null
};

const todoSlice = createSlice({
    name: 'todo',
    initialState: initialStates,
    reducers: {
        addTodo: (state, action) => {
            const { payload } = action;
            console.log('Payload: ', action);
            const fetchAllTodos = [...state.todoItems];
            fetchAllTodos.push(payload?.newItem);
            state.todoItems = fetchAllTodos;
        },

        removeTodo: (state, action) => {
            const { payload } = action;
            console.log('Action: ', action);
            const fetchAllTodos = [...state.todoItems];
            fetchAllTodos.splice(payload, 1);
            state.todoItems = fetchAllTodos;
        },

        updateTodo: (state, action) => {
            console.log('Action: ', action);
            const { payload } = action;
            const { key, updatedVal } = payload;
            const fetchAllTodos = [...state.todoItems];
            fetchAllTodos.splice(key, 1, updatedVal);
            state.todoItems = fetchAllTodos;
        }
    }
});

export const { addTodo, removeTodo, updateTodo } = todoSlice.actions;
export default todoSlice.reducer;