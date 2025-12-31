import { Trash } from "lucide-react";

function TaskCard({ task, deleteTask }) {
  return (
    <div className="bg-white my-4 mx-auto px-5 py-3 flex justify-between items-center border-l-4 border-green-600 rounded shadow-sm">
      <span className="text-lg">{task}</span>
      <Trash
        className="cursor-pointer text-[#164535] hover:text-red-600 transition"
        onClick={() => deleteTask(task)}
      />
    </div>
  );
}

export default TaskCard;
