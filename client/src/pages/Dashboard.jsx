import { useEffect, useState } from "react";
import axios from "axios";
import AddApplication from "../components/AddApplication";
import EditApplication from "../components/EditApplication";

function Dashboard() {
  const [applications, setApplications] = useState([]);
  const [editingApplication, setEditingApplication] = useState(null);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const handleApplicationAdded = (newApplication) => {
    setApplications((previous) => [newApplication, ...previous]);
  };

  const handleApplicationUpdated = (updatedApplication) => {
    setApplications((previous) =>
      previous.map((app) =>
        app._id === updatedApplication._id ? updatedApplication : app
      )
    );
    setEditingApplication(null);
    setError("");
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this application?"
    );

    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token");

      await axios.delete(
        `http://localhost:5000/api/applications/${id}`,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      setApplications((previous) =>
        previous.filter((app) => app._id !== id)
      );
      setError("");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to delete application."
      );
    }
  };

  const fetchApplications = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://localhost:5000/api/applications",
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      setApplications(response.data);
      setError("");
    } catch (err) {
      setError("Unable to load applications. Please login again.");
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  const statuses = [
    "Applied",
    "Shortlisted",
    "Interview",
    "Selected",
    "Rejected"
  ];

  const counts = {
    Total: applications.length,
    Applied: applications.filter((app) => app.status === "Applied").length,
    Shortlisted: applications.filter((app) => app.status === "Shortlisted").length,
    Interview: applications.filter((app) => app.status === "Interview").length,
    Selected: applications.filter((app) => app.status === "Selected").length,
    Rejected: applications.filter((app) => app.status === "Rejected").length
  };

  const filteredApplications = applications.filter((app) => {
    const matchesSearch =
      app.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.role.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      filterStatus === "All" || app.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="ct-layout">
      <aside className="ct-sidebar">
        <div className="ct-brand">
          <div className="ct-logo">C</div>
          <span>CareerTrack</span>
        </div>

        <p className="ct-menu-label">MENU</p>

        <nav className="ct-nav">
          <a href="#dashboard" className="ct-nav-link active">
            <span>▦</span> Dashboard
          </a>
          <a href="#applications" className="ct-nav-link">
            <span>▤</span> My Applications
          </a>
          <a href="#add-application" className="ct-nav-link">
            <span>＋</span> Add Application
          </a>
        </nav>

        <div className="ct-sidebar-bottom">
          <div className="ct-profile">
            <div className="ct-avatar">
              {(user.name || user.email || "U").charAt(0).toUpperCase()}
            </div>
            <div className="ct-profile-info">
              <strong>{user.name || "User"}</strong>
              <span>{user.email || "CareerTrack member"}</span>
            </div>
          </div>

          <button className="ct-logout" onClick={handleLogout}>
            ↪ Logout
          </button>
        </div>
      </aside>

      <main className="ct-main" id="dashboard">
        <div className="ct-topbar">
          <div>
            <span className="ct-eyebrow">WORKSPACE</span>
            <h1>Dashboard</h1>
          </div>

          <button className="ct-top-logout" onClick={handleLogout}>
            Logout ↗
          </button>
        </div>

        <section className="ct-welcome">
          <div>
            <span className="ct-welcome-tag">YOUR CAREER JOURNEY</span>
            <h2>Welcome back, {user.name || "there"}! 👋</h2>
            <p>
              Keep track of your opportunities and stay one step closer
              to your dream career.
            </p>
          </div>
          <div className="ct-welcome-decoration">✦</div>
        </section>

        {error && <p className="error">{error}</p>}

        <section className="ct-stats">
          <div className="ct-stat-card total">
            <span className="ct-stat-icon">▦</span>
            <p>Total Applications</p>
            <h3>{counts.Total}</h3>
            <span className="ct-stat-note">All your applications</span>
          </div>

          {statuses.map((status) => (
            <div className={`ct-stat-card ${status.toLowerCase()}`} key={status}>
              <span className="ct-stat-icon">●</span>
              <p>{status}</p>
              <h3>{counts[status]}</h3>
              <span className="ct-stat-note">Applications</span>
            </div>
          ))}
        </section>

        <section className="ct-section ct-add-section" id="add-application">
          <div className="ct-section-heading">
            <div>
              <span className="ct-eyebrow">GROW YOUR CAREER</span>
              <h2>Add New Application</h2>
              <p>Save a new job or internship opportunity.</p>
            </div>
            <span className="ct-heading-icon">＋</span>
          </div>

          <AddApplication onApplicationAdded={handleApplicationAdded} />
        </section>

        <section className="ct-section ct-applications-section" id="applications">
          <div className="ct-section-heading">
            <div>
              <span className="ct-eyebrow">YOUR OPPORTUNITIES</span>
              <h2>My Applications</h2>
              <p>Manage and monitor all your applications in one place.</p>
            </div>

            <span className="ct-total-badge">
              {applications.length} Total
            </span>
          </div>

          <div className="ct-toolbar">
            <input
              type="text"
              placeholder="⌕  Search company or job role..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="All">All Statuses</option>
              {statuses.map((status) => (
                <option value={status} key={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          {filteredApplications.length === 0 ? (
            <div className="ct-empty">
              <div className="ct-empty-icon">▤</div>
              <h3>No applications found</h3>
              <p>
                {applications.length === 0
                  ? "Add your first job or internship application to get started."
                  : "Try changing your search or status filter."}
              </p>
            </div>
          ) : (
            <div className="ct-application-grid">
              {filteredApplications.map((app) => (
                <div className="ct-application-card" key={app._id}>
                  {editingApplication?._id === app._id ? (
                    <EditApplication
                      application={app}
                      onApplicationUpdated={handleApplicationUpdated}
                      onCancel={() => setEditingApplication(null)}
                    />
                  ) : (
                    <>
                      <div className="ct-card-top">
                        <div className="ct-company-avatar">
                          {app.company.charAt(0).toUpperCase()}
                        </div>

                        <span
                          className={`ct-status ${app.status.toLowerCase()}`}
                        >
                          {app.status}
                        </span>
                      </div>

                      <h3>{app.company}</h3>
                      <p className="ct-role">{app.role}</p>

                      <span className="ct-type">{app.type}</span>

                      <div className="ct-card-details">
                        {app.deadline && (
                          <p>
                            <span>◷</span>
                            Deadline:{" "}
                            {new Date(app.deadline).toLocaleDateString()}
                          </p>
                        )}

                        {app.jobUrl && (
                          <p>
                            <span>↗</span>
                            <a
                              href={app.jobUrl}
                              target="_blank"
                              rel="noreferrer"
                            >
                              View Job Details
                            </a>
                          </p>
                        )}
                      </div>

                      <div className="ct-card-actions">
                        <button
                          className="ct-edit-btn"
                          onClick={() => setEditingApplication(app)}
                        >
                          Edit
                        </button>

                        <button
                          className="ct-delete-btn"
                          onClick={() => handleDelete(app._id)}
                        >
                          Delete
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        <footer className="ct-footer">
          <span>CareerTrack © 2026</span>
          <span>Organize your applications. Build your future.</span>
        </footer>
      </main>
    </div>
  );
}

export default Dashboard;