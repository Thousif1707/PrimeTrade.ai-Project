import { useState } from "react";

function CreateTaskModal() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://127.0.0.1:8000/api/tasks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({ title, description }),
      });

      if (res.status === 401) {
        window.location.href = "/login";
        return;
      }

      if (res.ok) {
        alert("Task created successfully!");
        setTitle("");
        setDescription("");
        window.location.reload();
      } else {
        const err = await res.json();
        alert(err.detail || "Error creating task");
      }
    } catch (err) {
      console.error("Task error:", err);
      alert("Network error. Check backend.");
    }
  };

  return (
    <div className="modal fade" id="createTaskModal">
      <div className="modal-dialog">
        <div className="modal-content">

          <div className="modal-header">
            <h5>Create Task</h5>
            <button className="btn-close" data-bs-dismiss="modal"></button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="modal-body">

              {/* Title */}
              <input
                className="form-control mb-2"
                placeholder="Task Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />

              {/* Description */}
              <textarea
                className="form-control"
                placeholder="Task Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />

            </div>

            <div className="modal-footer">
              <button className="btn btn-secondary" data-bs-dismiss="modal">
                Cancel
              </button>
              <button className="btn btn-primary">Create</button>
            </div>
          </form>

        </div>
      </div>
    </div>
  );
}

export default CreateTaskModal;