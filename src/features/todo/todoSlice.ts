import { createSlice , nanoid } from "@reduxjs/toolkit";

const initialState = {
    todos: [{
        id: "uklashdflkjsdhfkjlsadfhdslkfhh",// compatibel with nanao id hjahha,
        text: "HEHE This is narasimha"
    }]
};

export const todoSlice = createSlice({
    name: 'todo',
    initialState,
    reducers: {
        addTodo: (state , action) => {
            console.log("Adding todo");
            const todo = {
              id: nanoid(),
              text: String(action.payload) || "nothing can stop me haha"  
            };

            state.todos.push(todo);
        },
        removeTodo: (state , action) => {
            console.log("deleting todoo")
            const updated_todos  = state.todos.filter((x) => x.id !== action.payload)
            state.todos = updated_todos;
        }
    }
})

export const { addTodo , removeTodo } = todoSlice.actions;

export default todoSlice.reducer;