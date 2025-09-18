import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);
  const [taskName, setTaskName] = useState("");
  const [editingTask, setEditingTask] = useState(null);

  // ✅ Load tasks from backend
  useEffect(() => {
    if (user?._id) {
      axios
        .get(`http://localhost:5000/api/tasks/${user._id}`)
        .then((res) => setTasks(res.data))
        .catch((err) => console.error("Error fetching tasks:", err));
    }
  }, [user]);

  // ✅ Add task
  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!taskName.trim()) return;

    try {
      const res = await axios.post("http://localhost:5000/api/tasks", {
        userId: user._id,
        name: taskName,
      });
      setTasks([...tasks, res.data]);
      setTaskName("");
    } catch (err) {
      console.error("Error adding task:", err);
    }
  };

  // ✅ Edit task
  const handleEditTask = (task) => {
    setEditingTask(task);
    setTaskName(task.name);
  };

  const handleUpdateTask = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.put(
        `http://localhost:5000/api/tasks/${editingTask._id}`,
        { name: taskName }
      );
      setTasks(tasks.map((t) => (t._id === res.data._id ? res.data : t)));
      setEditingTask(null);
      setTaskName("");
    } catch (err) {
      console.error("Error updating task:", err);
    }
  };

  // ✅ Mark complete
  const handleCompleteTask = async (id, completed) => {
    try {
      const res = await axios.put(`http://localhost:5000/api/tasks/${id}`, {
        completed: !completed,
      });
      setTasks(tasks.map((t) => (t._id === res.data._id ? res.data : t)));
    } catch (err) {
      console.error("Error completing task:", err);
    }
  };

  // ✅ Delete
  const handleDeleteTask = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/tasks/${id}`);
      setTasks(tasks.filter((t) => t._id !== id));
    } catch (err) {
      console.error("Error deleting task:", err);
    }
  };

  return (
    <div className="container mt-5">
      {/* Card Heading */}
      <div className="card shadow p-4 mb-4" style={{ borderRadius: "12px" }}>
        <h1 className="text-center mb-3" style={{ color: "#800080" }}>
          📋 To-Do List
        </h1>
        <h4 className="text-center mb-0" style={{ color: "#4B0082" }}>
          Welcome, {user?.email}!
        </h4>
        <p className="text-center text-muted">
          Manage your tasks effectively 🚀
        </p>
      </div>

      {/* Add/Edit Form */}
      <div className="row justify-content-center mb-4">
        <div className="col-md-6">
          <form
            onSubmit={editingTask ? handleUpdateTask : handleAddTask}
            className="input-group"
          >
            <input
              type="text"
              className="form-control"
              placeholder="Enter task..."
              value={taskName}
              onChange={(e) => setTaskName(e.target.value)}
            />
            <button
              type="submit"
              className="btn btn-primary"
              style={{ backgroundColor: "#800080", borderColor: "#800080" }}
            >
              {editingTask ? "Update" : "Add"}
            </button>
          </form>
        </div>
      </div>

      {/* Task Table */}
      <div className="row justify-content-center">
        <div className="col-md-8">
          <table className="table table-striped table-bordered shadow">
            <thead className="table-dark text-center">
              <tr>
                <th>Task</th>
                <th>Status</th>
                <th style={{ width: "220px" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {tasks.length > 0 ? (
                tasks.map((task) => (
                  <tr key={task._id} className="align-middle">
                    <td
                      style={{
                        textDecoration: task.completed
                          ? "line-through"
                          : "none",
                      }}
                    >
                      {task.name}
                    </td>
                    <td className="text-center">
                      {task.completed ? "✅ Done" : "⏳ Pending"}
                    </td>
                    <td className="text-center">
                      <button
                        className="btn btn-success btn-sm me-2"
                        onClick={() =>
                          handleCompleteTask(task._id, task.completed)
                        }
                      >
                        {task.completed ? "Undo" : "Done"}
                      </button>
                      <button
                        className="btn btn-warning btn-sm me-2"
                        onClick={() => handleEditTask(task)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDeleteTask(task._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3" className="text-center text-muted">
                    No tasks yet. Add one above!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
