cd /workspaces/fullstack_developer_capstone
cat > server/frontend/src/components/Register/Register.jsx << 'EOF'
import React, { useState } from "react";

const Register = () => {
  const [userName, setUserName] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setlastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const gohome = () => {
    window.location.href = window.location.origin;
  };

  const register = async (e) => {
    e.preventDefault();
    setError("");

    const register_url = window.location.origin + "/djangoapp/register";

    try {
      const res = await fetch(register_url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userName: userName,
          password: password,
          firstName: firstName,
          lastName: lastName,
          email: email,
        }),
      });

      const json = await res.json();
      if (json.status) {
        sessionStorage.setItem("username", json.userName);
        window.location.href = window.location.origin;
      } else if (json.error === "Already Registered") {
        setError("The user with the same username is already registered");
      } else {
        setError("Registration failed. Please try again.");
      }
    } catch (err) {
      setError("Cannot reach the server. Please try again.");
    }
  };

  const styles = {
    wrapper: {
      maxWidth: "420px",
      margin: "60px auto",
      padding: "30px",
      border: "1px solid #ddd",
      borderRadius: "8px",
      fontFamily: "sans-serif",
    },
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "20px",
    },
    input: {
      width: "100%",
      padding: "10px",
      marginBottom: "15px",
      boxSizing: "border-box",
    },
    label: { display: "block", marginBottom: "5px", fontWeight: "bold" },
    button: {
      width: "100%",
      padding: "10px",
      background: "#0d6efd",
      color: "#fff",
      border: "none",
      borderRadius: "4px",
      fontSize: "16px",
      cursor: "pointer",
    },
    close: { cursor: "pointer", fontSize: "22px", textDecoration: "none" },
    error: { color: "red", marginBottom: "10px" },
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.header}>
        <h2 style={{ margin: 0 }}>Sign Up</h2>
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            gohome();
          }}
          style={styles.close}
        >
          &times;
        </a>
      </div>

      <form onSubmit={register}>
        <label style={styles.label} htmlFor="username">Username</label>
        <input
          id="username"
          type="text"
          name="username"
          placeholder="Username"
          style={styles.input}
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          required
        />

        <label style={styles.label} htmlFor="first_name">First Name</label>
        <input
          id="first_name"
          type="text"
          name="first_name"
          placeholder="First Name"
          style={styles.input}
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          required
        />

        <label style={styles.label} htmlFor="last_name">Last Name</label>
        <input
          id="last_name"
          type="text"
          name="last_name"
          placeholder="Last Name"
          style={styles.input}
          value={lastName}
          onChange={(e) => setlastName(e.target.value)}
          required
        />

        <label style={styles.label} htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          name="email"
          placeholder="Email"
          style={styles.input}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label style={styles.label} htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          name="psw"
          placeholder="Password"
          style={styles.input}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {error && <div style={styles.error}>{error}</div>}

        <button type="submit" style={styles.button}>
          Register
        </button>
      </form>
    </div>
  );
};

export default Register;
EOF