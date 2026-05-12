import {
  createContext,
  useContext,
  useMemo,
  useState,
} from "react";

const TaskContext = createContext();

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      text: "Finalize React Syllabus",
      status: "In Progress",
      completedAt: null,
    },
    {
      id: 2,
      text: "Build Dashboard UI",
      status: "In Progress",
      completedAt: null,
    },
    {
      id: 3,
      text: "Deploy React App",
      status: "Done",
      completedAt: new Date().toISOString(),
    },
  ]);

  function addTask(text) {
    const newTask = {
      id: Date.now(),
      text,
      status: "In Progress",
      completedAt: null,
    };

    setTasks((prev) => [...prev, newTask]);
  }

  function updateTaskStatus(id, newStatus) {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== id) return task;

        return {
          ...task,
          status: newStatus,

          completedAt:
            newStatus === "Done"
              ? new Date().toISOString()
              : null,
        };
      })
    );
  }

  function deleteTask(id) {
    setTasks((prev) =>
      prev.filter((task) => task.id !== id)
    );
  }

  const completedTasks = useMemo(() => {
    return tasks.filter(
      (task) => task.status === "Done"
    );
  }, [tasks]);

  const inProgressTasks = useMemo(() => {
    return tasks.filter(
      (task) => task.status === "In Progress"
    );
  }, [tasks]);

  const completedTodayTasks = useMemo(() => {
    const today = new Date().toDateString();

    return tasks.filter((task) => {
      return (task.status != "Done")
    });
  }, [tasks]);

  return (
    <TaskContext.Provider
      value={{
        tasks,
        setTasks,

        addTask,
        updateTaskStatus,
        deleteTask,

        completedTasks,
        inProgressTasks,
        completedTodayTasks,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  return useContext(TaskContext);
}