import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";

import { List } from "./List";
import { TodoProvider } from "../context/TodoContext";

import styles from "../styles/Home.module.css";

function App() {
  return (
    <div className={styles.wrapper}>
      <h1>Taskify</h1>
      <TodoProvider>
        <DndProvider backend={HTML5Backend}>
          <List />
        </DndProvider>
      </TodoProvider>
    </div>
  );
}

export default App;
