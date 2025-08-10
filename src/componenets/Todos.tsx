import { useSelector , useDispatch } from "react-redux"
import { removeTodo } from "../features/todo/todoSlice";
import AddTodo from "./AddTodo";

const Todos = () => {
  const dispacth = useDispatch();

  const todos = useSelector((state : { todos: {id:string , text:string}[] }) => state.todos);


  function DeleteTodo(id: string){
    dispacth (removeTodo(id));
  }

  return (
    <div>
      <AddTodo />
      <ul style={{
        display:"flex",
        flexDirection:"column",
        gap:"22px"
      }}>
        {todos.map(todo => (
          <li style={{
            display:"flex",
            gap: "40px",
            justifyContent: "center"
          }} key={todo.id}>
            {todo.text}
            <button onClick={() => DeleteTodo(todo.id)}>
              delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Todos