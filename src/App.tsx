import TodoFilters from "./components/TodoFilters/TodoFilters";
import TodoForm from "./components/TodoForm/TodoForm";
import TodoHeader from "./components/TodoHeader/TodoHeader";
import TodoList from "./components/TodoList/TodoList";

function App() {
  return (
    <main>
      {/* <TodoHeader /> */}
      <TodoForm />
      <TodoFilters />
      <TodoList />
    </main>
  );
}

export default App;
