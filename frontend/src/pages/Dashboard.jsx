import { useEffect, useState } from "react";

export default function Dashboard() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    setProjects([
      {
        _id: "1",
        name: "AI Task Manager",
        tasks: [
          { id: 1, title: "Design UI", status: "pending", due: "2026-05-01" },
          { id: 2, title: "Setup Backend", status: "completed", due: "2026-04-28" },
        ],
      },
      {
        _id: "2",
        name: "E-Commerce App",
        tasks: [
          { id: 3, title: "Product Page", status: "pending", due: "2026-05-05" },
        ],
      },
    ]);
  }, []);

  const today = new Date();

  // Stats calculation
  let total = 0,
    completed = 0,
    pending = 0,
    overdue = 0;

  projects.forEach((p) => {
    p.tasks.forEach((t) => {
      total++;
      if (t.status === "completed") completed++;
      else pending++;

      if (new Date(t.due) < today && t.status !== "completed") {
        overdue++;
      }
    });
  });

  const toggleStatus = (pid, tid) => {
    const updated = projects.map((p) => {
      if (p._id === pid) {
        return {
          ...p,
          tasks: p.tasks.map((t) =>
            t.id === tid
              ? {
                  ...t,
                  status: t.status === "pending" ? "completed" : "pending",
                }
              : t
          ),
        };
      }
      return p;
    });
    setProjects(updated);
  };

  const styles = {
    container: {
      padding: "20px",
      background: "#f4f6f9",
      minHeight: "100vh",
      fontFamily: "Arial",
    },
    header: {
      fontSize: "26px",
      fontWeight: "bold",
      marginBottom: "20px",
    },
    stats: {
      display: "grid",
      gridTemplateColumns: "repeat(4,1fr)",
      gap: "15px",
      marginBottom: "20px",
    },
    statCard: {
      background: "#fff",
      padding: "15px",
      borderRadius: "10px",
      textAlign: "center",
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(300px,1fr))",
      gap: "20px",
    },
    card: {
      background: "#fff",
      padding: "15px",
      borderRadius: "10px",
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    },
    task: {
      display: "flex",
      justifyContent: "space-between",
      marginTop: "10px",
      padding: "8px",
      borderRadius: "6px",
      background: "#f9f9f9",
    },
    overdue: {
      background: "#ffe5e5",
    },
    btn: {
      border: "none",
      padding: "5px 10px",
      borderRadius: "6px",
      cursor: "pointer",
      background: "#667eea",
      color: "#fff",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>Dashboard </div>

      {/* Stats */}
      <div style={styles.stats}>
        <div style={styles.statCard}>Total Tasks: {total}</div>
        <div style={styles.statCard}>Completed: {completed}</div>
        <div style={styles.statCard}>Pending: {pending}</div>
        <div style={styles.statCard}>Overdue: {overdue}</div>
      </div>

      {/* Projects */}
      <div style={styles.grid}>
        {projects.map((p) => (
          <div key={p._id} style={styles.card}>
            <h3>{p.name}</h3>

            {p.tasks.map((t) => {
              const isOverdue =
                new Date(t.due) < today && t.status !== "completed";

              return (
                <div
                  key={t.id}
                  style={{
                    ...styles.task,
                    ...(isOverdue ? styles.overdue : {}),
                  }}
                >
                  <div>
                    <b
                      style={{
                        textDecoration:
                          t.status === "completed"
                            ? "line-through"
                            : "none",
                      }}
                    >
                      {t.title}
                    </b>
                    <div style={{ fontSize: "12px", color: "gray" }}>
                      Due: {t.due}
                    </div>
                  </div>

                  <button
                    style={styles.btn}
                    onClick={() => toggleStatus(p._id, t.id)}
                  >
                    {t.status === "pending" ? "Done" : "Undo"}
                  </button>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}