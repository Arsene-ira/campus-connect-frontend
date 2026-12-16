import { useState, useEffect } from "react";
import { Link } from "react-router";
import {
  getAllStudents,
  createStudent,
  updateStudent,
  deleteStudent,
  searchStudentsByLastName,
} from "../services/studentService";
import { readError } from "../api/api";

const emptyForm = {
  firstName: "",
  lastName: "",
  studentNumber: "",
  email: "",
  phone: "",
};

export default function StudentPage() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [message, setMessage] = useState(null); // { text, ok }
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [searchText, setSearchText] = useState("");

  // Shared by "load all" and "search": runs a request and fills the table
  function loadFrom(request) {
    setLoading(true);
    request
      .then((res) => {
        setStudents(res.data);
        setLoadError("");
      })
      .catch((err) => setLoadError(readError(err)))
      .finally(() => setLoading(false));
  }

  function loadAll() {
    loadFrom(getAllStudents());
  }

  useEffect(() => {
    loadAll();
  }, []);

  // R6: search
  function handleSearch() {
    loadFrom(searchStudentsByLastName(searchText));
  }

  function handleShowAll() {
    setSearchText("");
    loadAll();
  }

  // R5: form
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
  }

  function handleSubmit(e) {
    e.preventDefault();
    const request = editingId
      ? updateStudent(editingId, form)
      : createStudent(form);

    request
      .then((res) => {
        setMessage({ text: res.data, ok: true });
        resetForm();
        setSearchText("");
        loadAll();
      })
      .catch((err) => setMessage({ text: readError(err), ok: false }));
  }

  function handleEdit(s) {
    setForm({
      firstName: s.firstName,
      lastName: s.lastName,
      studentNumber: s.studentNumber,
      email: s.email,
      phone: s.phone,
    });
    setEditingId(s.id);
  }

  function handleDelete(id) {
    if (!window.confirm("Delete this student?")) return;
    deleteStudent(id)
      .then((res) => {
        setMessage({ text: res.data, ok: true });
        setSearchText("");
        loadAll();
      })
      .catch((err) => setMessage({ text: readError(err), ok: false }));
  }

  return (
    <div>
      <h2>Students</h2>

      {message && (
        <p className={message.ok ? "msg-ok" : "msg-err"}>{message.text}</p>
      )}

      <form onSubmit={handleSubmit}>
        <input
          name="firstName"
          placeholder="First name"
          value={form.firstName}
          onChange={handleChange}
          required
        />
        <input
          name="lastName"
          placeholder="Last name"
          value={form.lastName}
          onChange={handleChange}
          required
        />
        <input
          name="studentNumber"
          placeholder="Student number"
          value={form.studentNumber}
          onChange={handleChange}
          required
        />
        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
          required
        />
        <button type="submit">{editingId ? "Update" : "Save"}</button>
        {editingId && (
          <button type="button" onClick={resetForm}>
            Cancel
          </button>
        )}
      </form>

      <p>
        <input
          placeholder="Search by lastName"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
        <button onClick={handleShowAll}>Show all</button>
      </p>

      {loading && <p>Loading...</p>}
      {loadError && <p className="msg-err">{loadError}</p>}

      {!loading && !loadError && students.length === 0 && (
        <p>No student found</p>
      )}

      {!loading && !loadError && students.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>First name</th>
              <th>Last name</th>
              <th>Student number</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id}>
                <td>{s.firstName}</td>
                <td>{s.lastName}</td>
                <td>{s.studentNumber}</td>
                <td>{s.email}</td>
                <td>{s.phone}</td>
                <td>
                  <button onClick={() => handleEdit(s)}>Edit</button>
                  <button onClick={() => handleDelete(s.id)}>
                    Delete
                  </button>{" "}
                  <Link
                    to={"/students/" + s.studentNumber + "/service-reviews"}
                  >
                    History
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
