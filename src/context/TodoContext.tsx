import {
  createContext,
  useState,
  type Dispatch,
  type FC,
  type ReactNode,
  type SetStateAction,
} from 'react';
import type { TodoType } from '../@types/TodoType';

interface ContextType {
  todos: TodoType[];
  setTodos: Dispatch<SetStateAction<TodoType[]>>;
  createTodo: (value: string) => void;
  deleteTodo: (index: number) => void;
}

export const Context = createContext<ContextType>({} as ContextType);

export const TodoContex: FC<{ children: ReactNode }> = ({ children }) => {
  const [todos, setTodos] = useState<TodoType[]>([
    { id: 1, value: 'Nima gap' },
  ]);

  function createTodo(value: string) {
    const data = {
      id: todos.length + 1,
      value: value,
    };
    setTodos((last) => [...last, data]);
  }

  function deleteTodo(index: number) {
    todos.splice(index, 1);
    setTodos((last) => [...last]);
  }
  return (
    <Context.Provider value={{ todos, setTodos, createTodo, deleteTodo }}>
      {children}
    </Context.Provider>
  );
};
