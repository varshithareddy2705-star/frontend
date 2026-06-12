import { useState, useEffect, useContext } from "react";
import axios from "axios";
import { AppContext } from "./App";

export default function Todo() {
  const { user } = useContext(AppContext);

  const [task, setTask] = useState({});
  const [tasks, setTasks] = useState([]);

  const url = `${import.meta.env.VITE_API_URL}/lists`;

  const config = {
    headers: {
      Authorization: `Bearer ${user.token}`
    }
  };

  const fetchTasks = async () => {
    const res = await axios.get(url, config);
    setTasks(res.data);
  };

  useEffect(() => {
    if (user.token) {
      fetchTasks();
    }
  }, []);

  const handleAdd = async () => {
    await axios.post(url, task, config);
    fetchTasks();
    setTask({});
  };

  const handleDelete = async (id) => {
    await axios.delete(`${url}/${id}`, config);
    fetchTasks();
  };

  return (
    <div className="page">
      <div className="card">
        <h3>To-do List</h3>

        <input
          type="text"
          value={task.task || ""}
          placeholder="Enter Task"
          onChange={(e) =>
            setTask({ ...task, task: e.target.value })
          }
        />

        <button onClick={handleAdd}>
          Add
        </button>

        <hr />

        {tasks.map((item) => (
          <li key={item._id}>
            {item.task}

            <button
              onClick={() => handleDelete(item._id)}
            >
              Delete
            </button>
          </li>
        ))}
      </div>
    </div>
  );
}