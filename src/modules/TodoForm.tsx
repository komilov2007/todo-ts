import { useContext, type SubmitEvent } from 'react';
import { Context } from '../context/TodoContext';

const TodoForm = () => {
  const { createTodo } = useContext(Context);

  function handleSubmit(evt: SubmitEvent<HTMLFormElement>) {
    evt.preventDefault();
    createTodo(evt.target.todo.value);
    evt.target.reset();
  }
  return (
    <div className="w-80 mx-auto mt-10 bg-gray-500 p-4 rounded-xl">
      <h2 className="text-white mb-3 text-sm font-semibold">Todo</h2>

      <form autoComplete="off" onSubmit={handleSubmit} className="flex gap-2">
        <input
          name="todo"
          type="text"
          placeholder="New task..."
          className="flex-1 px-3 py-2 border border-white text-white rounded-lg text-sm outline-none"
        />
        <button className="bg-black text-white px-4 py-2 rounded-lg text-sm">
          Add
        </button>
      </form>
    </div>
  );
};
export default TodoForm;
