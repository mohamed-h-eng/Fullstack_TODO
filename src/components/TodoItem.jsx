import { useTasks } from "../context/TaskContext";

const TodoItem = ({ task }) => {
  const { tasks, deleteTask, updateTaskStatus } = useTasks();
  const handleUpdate = () => {
    console.log("click")
    if (task.status ==="Done"){
      updateTaskStatus(task.id,"In Progress")
      task.status = "Done"
    }else{
      updateTaskStatus(task.id,"Done")
    }
  };
  return (
    <div className="list-group-item d-flex justify-content-between align-items-center border-0 mb-2 rounded-3 shadow-sm py-3" onClick={handleUpdate}>
      <div className="d-flex align-items-center">
        <button className="btn btn-sm border-0" onClick={handleUpdate}>
          <i
            className={`fa-solid ${task.status === "Done" ? "fa-circle-check text-success" : "fa-circle-dot text-warning"} me-3 fs-5`}
          ></i>
        </button>
        <span
          className={
            task.status === "Done"
              ? "text-decoration-line-through text-muted"
              : "fw-medium"
          }
        >
          {task.text}
        </span>
      </div>
      <button className="btn btn-sm btn-outline-danger border-0" onClick={() => deleteTask(task.id)}>
        <i className="fa-solid fa-trash"></i>
      </button>
    </div>
  );
};
export default TodoItem;