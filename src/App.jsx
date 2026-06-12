import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

export default function App() {
  const [task, setTask] = useState({});
  const [tasks, setTasks] = useState([]);

  const url = import.meta.env.VITE_API_URI;
  const fetchTasks = async () => {
    const res = await axios.get(url);
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);
  const handleAdd = async () => {
    await axios.post(url, task);
    fetchTasks();
    setTask({});
  };
  const handleDelete = async (id) => {
    await axios.delete(`${url}/${id}`);
    fetchTasks();
  };
  return (
<div>
      <h3>Todo List</h3>

      <p>
        <input
          type="text"
          placeholder="Enter Task"
          value = {task.task || ""}
          onChange={(e) =>
            setTask({ ...task, task: e.target.value })
          }
        />
      </p>

      <button onClick={handleAdd}>Add</button>
      <hr />

      {tasks.length > 0 &&
      tasks.map((item) => (
        <li key={item._id}>
          {item.task}
          <button
          onClick={() => handleDelete(item._id)}
          style={{ marginLeft: "10px" }}
          >
            Delete
          </button>
        </li>
      ))}
      </div>
  );
}