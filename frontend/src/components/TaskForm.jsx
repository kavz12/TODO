// frontend/src/components/TaskForm.jsx
import { useState } from "react";

const TaskForm = ({ addTask }) => {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setLoading(true);
    await addTask(text.trim());
    setText("");
    setLoading(false);
  };

  return (
    <form onSubmit={onSubmit} className="mb-3">
      <div className="input-group">
        <input
          className="form-control"
          placeholder="Add a new task..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button
          className="btn"
          type="submit"
          style={{ backgroundColor: "#4B0082", color: "#fff" }}
        >
          {loading ? "Adding..." : "Add"}
        </button>
      </div>
    </form>
  );
};

export default TaskForm;
