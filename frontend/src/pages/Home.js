import { useEffect, useState } from "react";
import Tasks from "../components/Tasks"; // ✅ IMPORT TASKS

function Home() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/api/users/me", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      if (!res.ok) {
        throw new Error("Not authenticated");
      }

      const data = await res.json();
      setUser(data);
    } catch (err) {
      setError("Please login to view your details");
    }
  };

  return (
    <div className="content-section py-4 px-4">
      <h2 className="mb-4">Dashboard</h2>

      {/* 🔹 If logged in */}
      {user ? (
        <>
          {/* 🔹 User Info */}
          <div className="card p-3 shadow-sm mb-4">
            <h4 className="mb-3">Welcome, {user.username} 👋</h4>

            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Role:</strong> {user.role}</p>

            <div className="mt-3">
              <button
                className="btn btn-danger"
                onClick={() => {
                  localStorage.removeItem("token");
                  window.location.href = "/login";
                }}
              >
                Logout
              </button>
            </div>
          </div>

          {/* 🔥 TASKS SECTION */}
          <Tasks />

        </>
      ) : (
        <div className="alert alert-warning">
          {error}
        </div>
      )}
    </div>
  );
}

export default Home;