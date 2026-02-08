import { useContext } from 'react';
import { Context } from '../context/TodoContext';
import type { TodoType } from '../@types/TodoType';

const TodoList = () => {
  const { todos, deleteTodo } = useContext(Context);

  return (
    <div className="w-80 mx-auto mt-10">
      <ul className="space-y-2 text-sm">
        {todos.map((item: TodoType, index) => (
          <li
            key={item.id}
            className="flex justify-between items-center bg-gray-500 text-white rounded-lg px-3 py-2"
          >
            <span>{item.value}</span>
            <span onClick={() => deleteTodo(index)} className="cursor-pointer">
              ✕
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};
export default TodoList;
