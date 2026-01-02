import TodoEditot from '@/components/todo-list/todo-editor';
import TodoItem from '@/components/todo-list/todo-item';

const dummyTodos = [
  {
    id: 1,
    content: 'Todo 1',
  },
  {
    id: 2,
    content: 'Todo 2',
  },
  {
    id: 3,
    content: 'Todo 3',
  },
];

const TodoListPage = () => {
  return (
    <div className="flex flex-col p-5">
      <h1 className="text-2xl font-bold">TodoList</h1>
      <TodoEditot />
      {dummyTodos.map((todo) => (
        <TodoItem key={todo.id} {...todo} />
      ))}
    </div>
  );
};
export default TodoListPage;
