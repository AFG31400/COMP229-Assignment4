
import { useEffect, useState } from "react";

export default function Education() {
  const [educations, setEducations] = useState([]);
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

  const loadEducations = async () => {
    try {
      const response = await fetch("http://localhost:3000/api/educations");
      const data = await response.json();

      if (!response.ok) {
        setMessage(data.error || "Could not load education records");
        return;
      }

      setEducations(Array.isArray(data) ? data : data.educations || []);
    } catch {
      setMessage("Could not connect to server");
    }
  };

  useEffect(() => {
    loadEducations();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const url = editingId
        ? `http://localhost:3000/api/educations/${editingId}`
        : "http://localhost:3000/api/educations";

      const response = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers,
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.error || "Could not save education");
        return;
      }

      setMessage(editingId ? "Education updated!" : "Education added!");
      setEditingId(null);
      setForm(emptyForm);
      loadEducations();
    } catch {
      setMessage("Could not connect to server");
    }
  };

  const handleEdit = (education) => {
    setEditingId(education._id);

    setForm({
      title: education.title || "",
      firstname: education.firstname || "",
      lastname: education.lastname || "",
      email: education.email || "",
      completion: education.completion
        ? education.completion.slice(0, 10)
        : "",
      description: education.description || "",
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this education record?")) return;

    try {
      const response = await fetch(
        `http://localhost:3000/api/educations/${id}`,
        { method: "DELETE", headers }
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.error || "Could not delete education");
        return;
      }

      setMessage("Education deleted!");
      loadEducations();
    } catch {
      setMessage("Could not connect to server");
    }
  };

  return (
    <div style={{ maxWidth: "850px", margin: "30px auto", padding: "20px" }}>
      <h1>Education</h1>

      {message && <p>{message}</p>}

      {isAdmin && (
        <form onSubmit={handleSubmit}>
          <h2>{editingId ? "Update Education" : "Add Education"}</h2>

          <input name="title" placeholder="Education Title" value={form.title} onChange={handleChange} required />
          <br /><br />

          <input name="firstname" placeholder="First Name" value={form.firstname} onChange={handleChange} />
          <br /><br />

          <input name="lastname" placeholder="Last Name" value={form.lastname} onChange={handleChange} />
          <br /><br />

          <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} />
          <br /><br />

          <input name="completion" type="date" value={form.completion} onChange={handleChange} />
          <br /><br />

          <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} required />
          <br /><br />

          <button type="submit">
            {editingId ? "Update Education" : "Add Education"}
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

      <h2>Education Records</h2>

      {educations.length === 0 && <p>No education records found.</p>}

      {educations.map((education) => (
        <div key={education._id} style={{ border: "1px solid #ccc", padding: "15px", margin: "15px 0" }}>
          <h3>{education.title}</h3>
          <p>{education.description}</p>
          <p>{education.firstname} {education.lastname}</p>
          <p>{education.email}</p>
          <p>
            {education.completion
              ? new Date(education.completion).toLocaleDateString()
              : ""}
          </p>

          {isAdmin && (
            <>
              <button onClick={() => handleEdit(education)}>Edit</button>
              <button onClick={() => handleDelete(education._id)}>Delete</button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}
