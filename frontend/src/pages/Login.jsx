import { useState } from "react";

export default function Login() {
  const [data, setData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const login = () => {
    if (data.email === "admin@gmail.com" && data.password === "123456") {
      localStorage.setItem("token", "dummy-token");
      window.location.href = "/dashboard"; // redirect
    } else {
      setError("Invalid email or password");
    }
  };

  const styles = {
    container: {
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(135deg, #667eea, #764ba2)",
      fontFamily: "Arial",
    },
    card: {
      background: "#fff",
      padding: "40px",
      borderRadius: "12px",
      width: "320px",
      textAlign: "center",
      boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
    },
    input: {
      width: "100%",
      padding: "10px",
      margin: "10px 0",
      borderRadius: "8px",
      border: "1px solid #ccc",
    },
    button: {
      width: "100%",
      padding: "10px",
      background: "#667eea",
      color: "#fff",
      border: "none",
      borderRadius: "8px",
      cursor: "pointer",
    },
    error: {
      color: "red",
      fontSize: "14px",
      marginBottom: "10px",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>Login</h2>

        {error && <p style={styles.error}>{error}</p>}

        <input
          placeholder="Email"
          style={styles.input}
          onChange={(e) =>
            setData({ ...data, email: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="Password"
          style={styles.input}
          onChange={(e) =>
            setData({ ...data, password: e.target.value })
          }
        />

        <button style={styles.button} onClick={login}>
          Login
        </button>

        <p style={{ marginTop: "10px", fontSize: "12px", color: "gray" }}>
          Use: admin@gmail.com / 123456
        </p>
      </div>
    </div>
  );
}