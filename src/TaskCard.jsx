import "./TaskCard.css";
import { Trash } from "lucide-react";

function TaskCard({ task , deleteTask }) {
  // const deleteCurrentTask = () => {
  //     // const newTasks = tasks.filter((t) =>t !==task);
  //     // setTask(newTasks);
  //     const copyOfTasks = [...tasks];
  //     const indexOfTask = copyOfTasks.indexOf(task);
  //     copyOfTasks.splice(indexOfTask, 1);
  //     setTask(copyOfTasks);
  //     localStorage.setItem("tasks", JSON.stringify(copyOfTasks) );
  // };
  return (
    <div className="task-card">
      {task}
      {/* <Trash  className="icon-delete-task" onClick={deleteCurrentTask}/> */}
      <Trash className="icon-delete-task" onClick={() => {
        deleteTask(task);
      }} />
    </div>
  );
}

export default TaskCard;
