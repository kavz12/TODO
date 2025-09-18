import React, { useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

function TaskList() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [taskName, setTaskName] = useState("");

  // Fetch tasks when page loads
  useEffect(() => {
    if (user) {
      axios
        .get(`http://localhost:5000/api/tasks/${user._id}`)
        .then((res) => setTasks(res.data))
        .catch((err) => console.error(err));
    }
  }, [user]);

  // Add task
  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!taskName.trim()) return;

    try {
      const res = await axios.post("http://localhost:5000/api/tasks", {
        userId: user._id,
        name: taskName,
      });

      setTasks([...tasks, res.data]); // update UI instantly
      setTaskName(""); // clear input
    } catch (err) {
      console.error("Error adding task:", err);
    }
  };

  // Mark task complete
  const handleToggleDone = async (id, completed) => {
    try {
      const res = await axios.put(`http://localhost:5000/api/tasks/${id}`, {
        completed: !completed,
      });
      setTasks(tasks.map((task) => (task._id === id ? res.data : task)));
    } catch (err) {
      console.error(err);
    }
  };

  // Delete task
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/tasks/${id}`);
      setTasks(tasks.filter((task) => task._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4 fw-bold text-primary">📋 ToDo List</h2>

      {/* Add Task Form */}
      <form
        onSubmit={handleAddTask}
        className="d-flex justify-content-center mb-4"
      >
        <input
          type="text"
          className="form-control w-50 me-2"
          placeholder="Enter a new task"
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
        />
        <button type="submit" className="btn btn-success">
          Add Task
        </button>
      </form>

      {/* Task Table */}
      <table className="table table-bordered table-striped text-center shadow">
        <thead className="table-dark">
          <tr>
            <th>Task</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.length === 0 ? (
            <tr>
              <td colSpan="3" className="text-muted">
                No tasks yet. Add one above!
              </td>
            </tr>
          ) : (
            tasks.map((task) => (
              <tr key={task._id}>
                <td
                  style={{
                    textDecoration: task.completed ? "line-through" : "none",
                  }}
                >
                  {task.name}
                </td>
                <td>
                  {task.completed ? (
                    <span className="badge bg-success">Done</span>
                  ) : (
                    <span className="badge bg-warning text-dark">Pending</span>
                  )}
                </td>
                <td>
                  <button
                    className="btn btn-sm btn-primary me-2"
                    onClick={() => handleToggleDone(task._id, task.completed)}
                  >
                    {task.completed ? "Undo" : "Done"}
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDelete(task._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default TaskList;
