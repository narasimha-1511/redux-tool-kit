import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import { addTodo } from '../features/todo/todoSlice';

const AddTodo = () => {

    const [text , setText] = useState("");
    const  dispatch = useDispatch();

    function handleAddTodo( e : React.FormEvent<HTMLFormElement> ) {
      e.preventDefault();
      dispatch(addTodo(text));
      setText("");
    }

  return (
    <form onSubmit={handleAddTodo}>
        <input
        type='text'
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder='enter the todo'
        />
        <button type='submit'>
        add todo
        </button>
    </form>
  )
}

export default AddTodo