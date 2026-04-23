import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import CreateTaskModal from "./CreateTaskModal";

function Layout({ children }) {
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "auto");

  // 🔥 Fetch user function (reusable)
  const fetchUser = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      setUser(null);
      return;
    }

    try {
      const res = await fetch("http://127.0.0.1:8000/api/users/me", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.ok) {
        const data = await res.json();
        setUser(data);
      } else {
        setUser(null);
      }
    } catch {
      setUser(null);
    }
  };

  // 🔥 RUN ON LOAD + LISTEN FOR LOGIN/LOGOUT
  useEffect(() => {
    fetchUser();

    // 👇 Listen for localStorage changes
    window.addEventListener("storage", fetchUser);

    return () => {
      window.removeEventListener("storage", fetchUser);
    };
  }, []);

  // 🔹 Theme handling
  useEffect(() => {
    const applyTheme = (t) => {
      if (t === "auto") {
        document.documentElement.setAttribute(
          "data-bs-theme",
          window.matchMedia("(prefers-color-scheme: dark)").matches
            ? "dark"
            : "light"
        );
      } else {
        document.documentElement.setAttribute("data-bs-theme", t);
      }
      localStorage.setItem("theme", t);
    };

    applyTheme(theme);
  }, [theme]);

  // 🔹 Logout
  const handleLogout = () => {
    localStorage.removeItem("token");

    // 🔥 trigger UI update
    window.dispatchEvent(new Event("storage"));

    window.location.href = "/login";
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      
      {/* 🔹 Navbar */}
      <nav className="navbar navbar-expand-md bg-dark fixed-top">
        <div className="container">
          <Link className="navbar-brand text-white" to="/">
            Task Manager
          </Link>

          <div className="ms-auto d-flex align-items-center">

            {user ? (
              <>
                {/* 🔥 Create Task Button */}
                <button
                  className="btn btn-outline-light me-2"
                  data-bs-toggle="modal"
                  data-bs-target="#createTaskModal"
                >
                  + New Task
                </button>

                <span className="text-white me-3">
                  {user.username} ({user.role})
                </span>

                <button className="btn btn-danger me-3" onClick={handleLogout}>
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link className="btn btn-outline-light me-2" to="/login">
                  Login
                </Link>
                <Link className="btn btn-light me-3" to="/register">
                  Register
                </Link>
              </>
            )}

            {/* 🔹 Theme Dropdown */}
            <div className="dropdown">
              <button
                className="btn btn-secondary dropdown-toggle"
                data-bs-toggle="dropdown"
              >
                {theme === "light"
                  ? "🌝 Light"
                  : theme === "dark"
                  ? "🌚 Dark"
                  : "🌗 Auto"}
              </button>

              <ul className="dropdown-menu dropdown-menu-end">
                <li>
                  <button
                    className="dropdown-item"
                    onClick={() => setTheme("light")}
                  >
                    🌝 Light
                  </button>
                </li>
                <li>
                  <button
                    className="dropdown-item"
                    onClick={() => setTheme("dark")}
                  >
                    🌚 Dark
                  </button>
                </li>
                <li>
                  <button
                    className="dropdown-item"
                    onClick={() => setTheme("auto")}
                  >
                    🌗 Auto
                  </button>
                </li>
              </ul>
            </div>

          </div>
        </div>
      </nav>

      {/* 🔹 Main Content */}
      <main className="container mt-5 pt-4">
        {children}
      </main>

      {/* 🔹 Footer */}
      <footer className="mt-auto py-3 bg-light text-center">
        © {new Date().getFullYear()} Task Manager App
      </footer>

      {/* 🔥 Task Modal */}
      <CreateTaskModal />
    </div>
  );
}

export default Layout;