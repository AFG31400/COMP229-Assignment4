
import { useEffect, useState } from "react";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [message, setMessage] = useState("");
  const [editingId, setEditingId] = useState(null);

  const emptyForm = {
    title: "",
    firstname: "",
    lastname: "",
    email: "",
    completion: "",
    description: "",
  };

  const [form, setForm] = useState(emptyForm);

  const storedData = JSON.parse(localStorage.getItem("jwt") || "null");

  const isAdmin =
    storedData?.user?.email === "nmusafer13@gmail.com";

  const headers = {
    "Content-Type": "application/json",
    Authorization: storedData?.token
      ? `Bearer ${storedData.token}`
      : "",
  };

  const loadProjects = async () => {
    try {
      const response = await fetch("http://localhost:3000/api/projects");
      const data = await response.json();

      if (!response.ok) {
        setMessage(data.error || "Could not load projects");
        return;
      }

      setProjects(Array.isArray(data) ? data : data.projects || []);
    } catch {
      setMessage("Could not connect to server");
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const url = editingId
        ? `http://localhost:3000/api/projects/${editingId}`
        : "http://localhost:3000/api/projects";

      const response = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers,
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.error || "Could not save project");
        return;
      }

      setMessage(editingId ? "Project updated!" : "Project created!");
      setEditingId(null);
      setForm(emptyForm);
      loadProjects();
    } catch {
      setMessage("Could not connect to server");
    }
  };

  const handleEdit = (project) => {
    setEditingId(project._id);

    setForm({
      title: project.title || "",
      firstname: project.firstname || "",
      lastname: project.lastname || "",
      email: project.email || "",
      completion: project.completion
        ? project.completion.slice(0, 10)
        : "",
      description: project.description || "",
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this project?")) return;

    try {
      const response = await fetch(
        `http://localhost:3000/api/projects/${id}`,
        { method: "DELETE", headers }
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.error || "Could not delete project");
        return;
      }

      setMessage("Project deleted!");
      loadProjects();
    } catch {
      setMessage("Could not connect to server");
    }
  };

  return (
    <div style={{ maxWidth: "850px", margin: "30px auto", padding: "20px" }}>
      <h1>Projects</h1>

      {message && <p>{message}</p>}

      {isAdmin && (
        <form onSubmit={handleSubmit}>
          <h2>{editingId ? "Update Project" : "Add Project"}</h2>

          <input name="title" placeholder="Project Title" value={form.title} onChange={handleChange} required />
          <br /><br />

          <input name="firstname" placeholder="First Name" value={form.firstname} onChange={handleChange} />
          <br /><br />

          <input name="lastname" placeholder="Last Name" value={form.lastname} onChange={handleChange} />
          <br /><br />

          <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} />
          <br /><br />

          <input name="completion" type="date" value={form.completion} onChange={handleChange} />
          <br /><br />

          <textarea name="description" placeholder="Project Description" value={form.description} onChange={handleChange} required />
          <br /><br />

          <button type="submit">
            {editingId ? "Update Project" : "Add Project"}
          </button>

          {editingId && (
            <button type="button" onClick={() => {
              setEditingId(null);
              setForm(emptyForm);
            }}>
              Cancel
            </button>
          )}
        </form>
      )}

      <h2>All Projects</h2>

      {projects.length === 0 && <p>No projects found.</p>}

      {projects.map((project) => (
        <div key={project._id} style={{ border: "1px solid #ccc", padding: "15px", margin: "15px 0" }}>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <p>{project.firstname} {project.lastname}</p>
          <p>{project.email}</p>
          <p>
            {project.completion
              ? new Date(project.completion).toLocaleDateString()
              : ""}
          </p>

          {isAdmin && (
            <>
              <button onClick={() => handleEdit(project)}>Edit</button>
              <button onClick={() => handleDelete(project._id)}>Delete</button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}
