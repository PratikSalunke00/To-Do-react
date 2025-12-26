import { useEffect, useState } from "react";
import "./App.css";
import TaskCard from "./TaskCard";

function App() {
  
  const [tasks, setTask] = useState([]);

  const [newTask, setNewTask] = useState("");
  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks"));
    if (savedTasks) {
      setTask(savedTasks);
    }
  }, []);

  const saveTasksToLocalStorage = (tasksToSave) => {
    localStorage.setItem("tasks", JSON.stringify(tasksToSave));
  };

  const addTask = () => {
    const newTasks = [newTask, ...tasks];
    setTask(newTasks);
    setNewTask("");
    saveTasksToLocalStorage(newTasks);
  };

  const deleteTask = (taskName) => {
    const filteredTask = tasks.filter((task) => task !== taskName);
    setTask(filteredTask);
    saveTasksToLocalStorage(filteredTask);
  };

  return (
    <div>
      <h1 className="heading">ToDo app</h1>
      <p className="sub-heading">
        Manage your tasks efficiently with this simple Todo App.
        <span className="badge-highlight"> No fluff</span>, just pure
        productivity!
      </p>

      <div className="task-list">
        {tasks.map((task, idx) => {
          return (
            <TaskCard key={idx} task={task} deleteTask= {deleteTask}
             />
          );
        })}
      </div>

      <div className="todo-add-container">
        <input
          type="text"
          className="task-input"
          value={newTask}
          onChange={(e) => {
            setNewTask(e.target.value);
          }}
        />
        <button className="btn-task-add" onClick={addTask}>
          Add Task
        </button>
      </div>
    </div>
  );
}

export default App;
