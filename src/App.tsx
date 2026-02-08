import { memo } from 'react';
import TodoForm from './modules/TodoForm';
import TodoList from './modules/TodoList';

const App = () => {
  return (
    <div className="">
      <TodoForm />
      <TodoList />
    </div>
  );
};

export default memo(App);
