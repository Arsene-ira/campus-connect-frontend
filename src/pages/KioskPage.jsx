import { useState, useEffect } from "react";
import {
  getAllKiosks,
  getFreeKiosks,
  createKiosk,
  updateKiosk,
  deleteKiosk,
} from "../services/kioskService";
import { readError } from "../api/api";

const emptyForm = { kioskNumber: "", name: "" };

export default function KioskPage() {
  const [kiosks, setKiosks] = useState([]);
  const [mode, setMode] = useState("all"); // "all" or "free"
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [message, setMessage] = useState(null); // { text, ok }
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  function loadKiosks(which) {
    setLoading(true);
    const request = which === "free" ? getFreeKiosks() : getAllKiosks();
    request
      .then((res) => {
        setKiosks([...res.data].sort((a, b) => a.kioskNumber - b.kioskNumber));
        setLoadError("");
      })
      .catch((err) => setLoadError(readError(err)))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    loadKiosks("all");
  }, []);

  function showList(which) {
    setMode(which);
    loadKiosks(which);
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
  }

  function handleSubmit(e) {
    e.preventDefault();
    // An input always gives text, so the number is converted before sending
    const data = { kioskNumber: Number(form.kioskNumber), name: form.name };
    const request = editingId
      ? updateKiosk(editingId, data)
      : createKiosk(data);

    request
      .then((res) => {
        setMessage({ text: res.data, ok: true });
        resetForm();
        loadKiosks(mode);
      })
      .catch((err) => setMessage({ text: readError(err), ok: false }));
  }

  function handleEdit(kiosk) {
    setForm({ kioskNumber: kiosk.kioskNumber, name: kiosk.name });
    setEditingId(kiosk.id);
  }

  function handleDelete(id) {
    if (!window.confirm("Delete this kiosk?")) return;
    deleteKiosk(id)
      .then((res) => {
        setMessage({ text: res.data, ok: true });
        loadKiosks(mode);
      })
      .catch((err) => setMessage({ text: readError(err), ok: false }));
  }

  return (
    <div>
      <h2>Kiosks</h2>

      {message && (
        <p className={message.ok ? "msg-ok" : "msg-err"}>{message.text}</p>
      )}

      <form onSubmit={handleSubmit}>
        <input
          type="number"
          name="kioskNumber"
          placeholder="Kiosk number"
          value={form.kioskNumber}
          onChange={handleChange}
          required
        />
        <input
          name="name"
          placeholder="Name"
          value={form.name}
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
        <button onClick={() => showList("all")}>All kiosks</button>
        <button onClick={() => showList("free")}>Free kiosks</button>
        <strong>
          {" "}
          Showing: {mode === "free" ? "free kiosks" : "all kiosks"}
        </strong>
      </p>

      {loading && <p>Loading...</p>}
      {loadError && <p className="msg-err">{loadError}</p>}

      {!loading && !loadError && (
        <table>
          <thead>
            <tr>
              <th>Kiosk number</th>
              <th>Name</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {kiosks.map((k) => (
              <tr key={k.id}>
                <td>{k.kioskNumber}</td>
                <td>{k.name}</td>
                <td>
                  <button onClick={() => handleEdit(k)}>Edit</button>
                  <button onClick={() => handleDelete(k.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
