import { useEffect, useState } from "react";

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const token = localStorage.getItem("token");

  // 🔹 Fetch tasks
  const fetchTasks = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/api/tasks", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      setTasks(data);
    } catch (err) {
      console.error("Error fetching tasks:", err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // 🔹 Create task
  const handleCreate = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://127.0.0.1:8000/api/tasks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title, description }),
      });

      if (res.ok) {
        setTitle("");
        setDescription("");
        fetchTasks();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // 🔹 Delete
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this task?")) return;

    await fetch(`http://127.0.0.1:8000/api/tasks/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });

    fetchTasks();
  };

  // 🔥 Enable edit mode
  const startEdit = (id) => {
    setTasks(tasks.map(t =>
      t.id === id ? { ...t, editing: true } : t
    ));
  };

  // 🔥 Handle input change
  const handleChange = (id, field, value) => {
    setTasks(tasks.map(t =>
      t.id === id ? { ...t, [field]: value } : t
    ));
  };

  // 🔥 Save update
  const saveEdit = async (task) => {
    await fetch(`http://127.0.0.1:8000/api/tasks/${task.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        title: task.title,
        description: task.description,
      }),
    });

    fetchTasks();
  };

  return (
    <div className="mt-4">

      <h3>Create Task</h3>
      <form onSubmit={handleCreate} className="mb-4">
        <input
          className="form-control mb-2"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          className="form-control mb-2"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button className="btn btn-primary">Add Task</button>
      </form>

      <h3>Your Tasks</h3>

      {tasks.length === 0 ? (
        <p>No tasks found</p>
      ) : (
        <ul className="list-group">
          {tasks.map((task) => (
            <li key={task.id} className="list-group-item">

              {task.editing ? (
                <>
                  <input
                    className="form-control mb-2"
                    value={task.title}
                    onChange={(e) =>
                      handleChange(task.id, "title", e.target.value)
                    }
                  />

                  <textarea
                    className="form-control mb-2"
                    value={task.description}
                    onChange={(e) =>
                      handleChange(task.id, "description", e.target.value)
                    }
                  />

                  <button
                    className="btn btn-success btn-sm me-2"
                    onClick={() => saveEdit(task)}
                  >
                    Save
                  </button>

                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={fetchTasks}
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  <strong>{task.title}</strong>
                  <p>{task.description}</p>

                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => startEdit(task.id)}
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(task.id)}
                  >
                    Delete
                  </button>
                </>
              )}

            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Tasks;