function Dashboard() {
  return (
    <div style={{ padding: 40 }}>
      <h1>User Dashboard</h1>
      <h3>Enrolled Courses</h3>

      <div style={{ marginTop: 16 }}>
        <div style={{ marginBottom: 12 }}>
          <strong>React Development Course</strong>
          <div>Progress: 60%</div>
        </div>

        <div>
          <strong>Node.js Course</strong>
          <div>Progress: 30%</div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
