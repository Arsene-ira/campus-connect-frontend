import { useState, useEffect } from "react";
import {
  getAllServiceTypes,
  createServiceType,
  updateServiceType,
  deleteServiceType,
} from "../services/serviceTypeService";
import { readError } from "../api/api";

export default function ServiceTypePage() {
  const [types, setTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [message, setMessage] = useState(null); // { text, ok }
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState(null);

  function loadTypes() {
    setLoading(true);
    getAllServiceTypes()
      .then((res) => {
        setTypes(res.data);
        setLoadError("");
      })
      .catch((err) => setLoadError(readError(err)))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    loadTypes();
  }, []);

  function resetForm() {
    setName("");
    setEditingId(null);
  }

  function handleSubmit(e) {
    e.preventDefault();
    const request = editingId
      ? updateServiceType(editingId, { name })
      : createServiceType({ name });

    request
      .then((res) => {
        setMessage({ text: res.data, ok: true });
        resetForm();
        loadTypes();
      })
      .catch((err) => setMessage({ text: readError(err), ok: false }));
  }

  function handleEdit(type) {
    setName(type.name);
    setEditingId(type.id);
  }

  function handleDelete(id) {
    if (!window.confirm("Delete this service type?")) return;
    deleteServiceType(id)
      .then((res) => {
        setMessage({ text: res.data, ok: true });
        loadTypes();
      })
      .catch((err) => setMessage({ text: readError(err), ok: false }));
  }

  return (
    <div>
      <h2>Service types</h2>

      {message && (
        <p className={message.ok ? "msg-ok" : "msg-err"}>{message.text}</p>
      )}

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <button type="submit">{editingId ? "Update" : "Save"}</button>
        {editingId && (
          <button type="button" onClick={resetForm}>
            Cancel
          </button>
        )}
      </form>

      {loading && <p>Loading...</p>}
      {loadError && <p className="msg-err">{loadError}</p>}

      {!loading && !loadError && (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {types.map((t) => (
              <tr key={t.id}>
                <td>{t.name}</td>
                <td>
                  <button onClick={() => handleEdit(t)}>Edit</button>
                  <button onClick={() => handleDelete(t.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
