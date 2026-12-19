import { useState } from "react";
import axios from "axios";

function EditApplication({
  application,
  onApplicationUpdated,
  onCancel
}) {
  const [formData, setFormData] = useState({
    company: application.company || "",
    role: application.role || "",
    type: application.type || "Internship",
    status: application.status || "Applied",
    deadline: application.deadline
      ? application.deadline.slice(0, 10)
      : "",
    jobUrl: application.jobUrl || "",
    description: application.description || "",
    notes: application.notes || ""
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const token = localStorage.getItem("token");

      const response = await axios.put(
        `http://localhost:5000/api/applications/${application._id}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      onApplicationUpdated(response.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to update application."
      );
    }
  };

  return (
    <form className="application-form" onSubmit={handleSubmit}>
      <h2>Edit Application</h2>

      {error && <p className="error">{error}</p>}

      <input
        name="company"
        placeholder="Company name"
        value={formData.company}
        onChange={handleChange}
        required
      />

      <input
        name="role"
        placeholder="Job role"
        value={formData.role}
        onChange={handleChange}
        required
      />

      <select name="type" value={formData.type} onChange={handleChange}>
        <option value="Internship">Internship</option>
        <option value="Full-time">Full-time</option>
        <option value="Part-time">Part-time</option>
      </select>

      <select name="status" value={formData.status} onChange={handleChange}>
        <option value="Applied">Applied</option>
        <option value="Shortlisted">Shortlisted</option>
        <option value="Interview">Interview</option>
        <option value="Selected">Selected</option>
        <option value="Rejected">Rejected</option>
      </select>

      <label>Application deadline</label>
      <input
        type="date"
        name="deadline"
        value={formData.deadline}
        onChange={handleChange}
      />

      <input
        type="url"
        name="jobUrl"
        placeholder="Job application URL"
        value={formData.jobUrl}
        onChange={handleChange}
      />

      <textarea
        name="description"
        placeholder="Description"
        value={formData.description}
        onChange={handleChange}
      />

      <textarea
        name="notes"
        placeholder="Notes"
        value={formData.notes}
        onChange={handleChange}
      />

      <button type="submit">Save Changes</button>

      <button type="button" onClick={onCancel}>
        Cancel
      </button>
    </form>
  );
}

export default EditApplication;