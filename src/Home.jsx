import React, { useState, useEffect } from "react";

function Home() {
  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem("tasks")) || []
  );
  const [input, setInput] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!input) return;

    if (editIndex !== null) {
      const updated = [...tasks];
      updated[editIndex].text = input;
      setTasks(updated);
      setEditIndex(null);
    } else {
      setTasks([...tasks, { text: input, done: false }]);
    }

    setInput("");
  };

  const deleteTask = (i) => {
    setTasks(tasks.filter((_, index) => index !== i));
  };

  const toggleTask = (i) => {
    const updated = [...tasks];
    updated[i].done = !updated[i].done;
    setTasks(updated);
  };

  const startEdit = (i) => {
    setInput(tasks[i].text);
    setEditIndex(i);
  };

  const completed = tasks.filter((t) => t.done).length;
  const progress = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  return (
    <div className="app">
      <h2>My Tasks</h2>

      <div className="input-box">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter task"
        />
        <button onClick={addTask}>
          {editIndex !== null ? "Update" : "Add"}
        </button>
      </div>

      <div className="progress">
        <div className="bar">
          <div style={{ width: `${progress}%` }}></div>
        </div>
        <p>{progress}% Completed</p>
      </div>

      {tasks.map((t, i) => (
        <div className="task" key={i}>
          <span
            onClick={() => toggleTask(i)}
            className={t.done ? "done" : ""}
          >
            {t.text}
          </span>

          <div>
            <button onClick={() => startEdit(i)}>✏️</button>
            <button onClick={() => deleteTask(i)}>❌</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Home;