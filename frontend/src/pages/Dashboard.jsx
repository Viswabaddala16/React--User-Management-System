import { useMemo } from "react";
import { getAuth, clearAuth } from "../api";
import { useNavigate } from "react-router-dom";
import "../styles.css";

/**
 * Dashboard Page (Protected)
 * Displays static user data after login/registration.
 */
export default function Dashboard() {
  const nav = useNavigate();
  const auth = getAuth();

  // Dummy data for static table
  const rows = useMemo(
    () => [
      { id: 1, name: "Michael Holz", dob: "04/10/2013", email: "michael.holz@example.com", password: "********" },
      { id: 2, name: "Paula Wilson", dob: "05/08/2014", email: "paula.wilson@example.com", password: "********" },
      { id: 3, name: "Antonio Moreno", dob: "11/05/2015", email: "antonio.moreno@example.com", password: "********" },
      { id: 4, name: "Mary Saveley", dob: "06/09/2016", email: "mary.saveley@example.com", password: "********" },
      { id: 5, name: "Martin Sommer", dob: "12/08/2017", email: "martin.sommer@example.com", password: "********" },
    ],
    []
  );

  // ✅ Fixed: use function reference, not function call
  const logout = () => {
    clearAuth();
    nav("/login");
  };

  return (
    <div className="dashboard-bg">
      <div className="table-wrap">
        <div className="table-card">
          <div className="toolbar new-toolbar">
            <div className="user">
              <span className="welcome-text">
                Signed in as <strong>{auth?.user?.name}</strong>
              </span>
              <br />
              <span className="user-email">({auth?.user?.email})</span>
            </div>
            {/* ✅ FIXED: Corrected onClick function binding */}
            <button className="logout small" onClick={logout}>
              Log out
            </button>
          </div>

          <table className="table clean-table">
            <thead>
              <tr>
                <th style={{ width: "5%" }}>#</th>
                <th style={{ width: "25%" }}>Name</th>
                <th style={{ width: "20%" }}>Date of Birth</th>
                <th style={{ width: "30%" }}>Email</th>
                <th style={{ width: "10%" }}>Password</th>
                <th style={{ width: "10%" }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}>
                  <td className="center-cell">{r.id}</td>
                  <td className="user-cell">
                    <img
                      src={`https://i.pravatar.cc/40?img=${r.id}`}
                      alt={r.name}
                      className="avatar"
                    />
                    <span className="username">{r.name}</span>
                  </td>
                  <td className="center-cell">{r.dob}</td>
                  <td>{r.email}</td>
                  <td className="center-cell">{r.password}</td>
                  <td className="center-cell">
                    <button className="icon-btn edit">⚙️</button>
                    <button className="icon-btn delete">❌</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

        </div>
      </div>
    </div>
  );
}
