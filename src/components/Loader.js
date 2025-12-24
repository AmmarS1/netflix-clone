// src/components/Loader.js  (updated)
import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import LoaderSpinner from "./LoaderSpinner"; // spinner component
import "./users.css";

function generatePassword(len = 10) {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+";
  let out = "";
  for (let i = 0; i < len; i++) {
    out += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return out;
}

export default function Loader() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false); // show spinner
  const [error, setError] = useState(null);
  const [selectedUserId, setSelectedUserId] = useState(null);
  const mountedRef = useRef(false);

  async function fetchUsers() {
    setError(null);
    setLoading(true);

    try {
      const res = await axios.get("https://jsonplaceholder.typicode.com/users");
      const withPasswords = res.data.map((u) => ({
        ...u,
        __password: generatePassword(10),
        __reveal: false,
      }));

      // only update state if component is still mounted
      if (mountedRef.current) setUsers(withPasswords);
    } catch (err) {
      console.error(err);
      if (mountedRef.current) setError("Failed to fetch users");
    } finally {
      // small delay so loader doesn't flash too quickly (optional)
      setTimeout(() => {
        if (mountedRef.current) setLoading(false);
      }, 220);
    }
  }

  useEffect(() => {
    mountedRef.current = true;
    fetchUsers();

    return () => {
      mountedRef.current = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function toggleSelect(userId) {
    setSelectedUserId((prev) => (prev === userId ? null : userId));
  }

  function toggleReveal(userId) {
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, __reveal: !u.__reveal } : u))
    );
  }

  return (
    <div className="users-root">
      {/* loader overlay at top-level so it covers everything */}
      <LoaderSpinner visible={loading} text="Loading users" />

      <div className="users-header">
        <h2>Users</h2>
        <div className="users-actions">
          <button className="btn refresh-btn" onClick={fetchUsers}>
            Refresh
          </button>
        </div>
      </div>

      {error && <div className="error">{error}</div>}

      <div className="users-list">
        {users.map((user) => (
          <div
            key={user.id}
            className={`user-item ${selectedUserId === user.id ? "open" : ""}`}
          >
            <button
              className="user-toggle"
              onClick={() => toggleSelect(user.id)}
              aria-expanded={selectedUserId === user.id}
            >
              <div>
                <div className="user-name">{user.name}</div>
                <div className="user-username">@{user.username}</div>
              </div>
              <div className="chev">
                {selectedUserId === user.id ? "▾" : "▸"}
              </div>
            </button>

            {selectedUserId === user.id && (
              <div className="details-box" role="region">
                <div className="detail-row">
                  <span className="label">Name</span>
                  <span className="value">{user.name}</span>
                </div>

                <div className="detail-row">
                  <span className="label">Email</span>
                  <span className="value">{user.email}</span>
                </div>

                <div className="detail-row password-row">
                  <span className="label">Password</span>

                  <div className="password-wrap">
                    <input
                      className="password-input"
                      type={user.__reveal ? "text" : "password"}
                      value={user.__password}
                      readOnly
                    />
                    <button
                      className="reveal-btn"
                      onClick={() => toggleReveal(user.id)}
                    >
                      {user.__reveal ? "Hide" : "Show"}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
