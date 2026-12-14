import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API_URL = "http://localhost:5000";

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const fetchUsers = async () => {
    try {
      const response = await axios.get(`${API_URL}/users`);
      setUsers(response.data);
    } catch (error) {
      console.error("Failed to fetch users:", error);
    }
  };

useEffect(() => {
    void fetchUsers();
}, []);

  const addUser = async (e) => {
    e.preventDefault();

    if (!name.trim() || !email.trim()) return;

    try {
      await axios.post(`${API_URL}/users`, { name, email });
      setName("");
      setEmail("");
      await fetchUsers();
    } catch (error) {
      console.error("Failed to add user:", error);
      alert(error.response?.data?.message || "Failed to add user");
    }
  };

  return (
    <div className="dashboard">
      <header className="header">
        <div>
          <h1>Three-Tier Application</h1>
          <p>DevOps User Management Dashboard</p>
        </div>
        <span className="status">Frontend Online</span>
      </header>

      <main className="container">
        <section className="stats">
          <div className="stat-card">
            <p>Total Users</p>
            <h2>{users.length}</h2>
          </div>
          <div className="stat-card">
            <p>Application</p>
            <h2>Running</h2>
          </div>
          <div className="stat-card">
            <p>Environment</p>
            <h2>Development</h2>
          </div>
        </section>

        <section className="panel">
          <h2>Add New User</h2>
          <form onSubmit={addUser} className="user-form">
            <input
              type="text"
              placeholder="Enter user name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <input
              type="email"
              placeholder="Enter email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit">Add User</button>
          </form>
        </section>

        <section className="panel">
          <h2>Users List</h2>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                </tr>
              </thead>
              <tbody>
                {users.length === 0 ? (
                  <tr>
                    <td colSpan="3" className="empty">
                      No users added yet
                    </td>
                  </tr>
                ) : (
                  users.map((user) => (
                    <tr key={user.id}>
                      <td>{user.id}</td>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
