
import { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [users, setUsers] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [search, setSearch] = useState("");

  // Add or update user
  function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim() || !email.trim()) {
      alert("Please fill all fields");
      return;
    }

    const userData = {
      name: name,
      email: email
    };

    if (editIndex !== null) {
      const updatedUsers = [...users];
      updatedUsers[editIndex] = userData;
      setUsers(updatedUsers);
      setEditIndex(null);
    } else {
      setUsers([...users, userData]);
    }

    setName("");
    setEmail("");
  }

  // Delete user
  function deleteUser(index) {
    setUsers(users.filter((_, i) => i !== index));

    if (editIndex === index) {
      setEditIndex(null);
      setName("");
      setEmail("");
    }
  }

  // Edit user
  function editUser(index) {
    setName(users[index].name);
    setEmail(users[index].email);
    setEditIndex(index);
  }

  // Search users
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase()) ||
    user.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">

      <h1>User Management</h1>
      <p className="subtitle">Manage your users easily</p>

      {/* User Form */}
      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Enter full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button type="submit">
          {editIndex !== null ? "Update User" : "Add User"}
        </button>

      </form>

      {/* Search */}
      <input
        className="search"
        type="text"
        placeholder="Search users..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="user-heading">
        <h2>All Users</h2>
        <span>Total: {users.length}</span>
      </div>

      {/* User List */}
      <div className="user-list">

        {filteredUsers.length === 0 ? (
          <p className="empty">No users found</p>
        ) : (
          filteredUsers.map((user) => {
            const index = users.indexOf(user);

            return (
              <div className="user-card" key={index}>

                <div>
                  <h3>{user.name}</h3>
                  <p>{user.email}</p>
                </div>

                <div className="actions">
                  <button
                    className="edit"
                    onClick={() => editUser(index)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete"
                    onClick={() => deleteUser(index)}
                  >
                    Delete
                  </button>
                </div>

              </div>
            );
          })
        )}

      </div>

    </div>
  );
}

export default App;
