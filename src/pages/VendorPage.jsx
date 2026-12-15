import { useState, useEffect } from "react";
import { Link } from "react-router";
import {
  getAllVendors,
  createVendor,
  updateVendor,
  deleteVendor,
} from "../services/vendorService";
import { readError } from "../api/api";

const emptyForm = { businessName: "", ownerName: "", phone: "" };

export default function VendorPage() {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [message, setMessage] = useState(null); // { text, ok }
  const [form, setForm] = useState(emptyForm);
  const [editingVendor, setEditingVendor] = useState(null);

  function loadVendors() {
    setLoading(true);
    getAllVendors()
      .then((res) => {
        setVendors(res.data);
        setLoadError("");
      })
      .catch((err) => setLoadError(readError(err)))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    loadVendors();
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function resetForm() {
    setForm(emptyForm);
    setEditingVendor(null);
  }

  function handleSubmit(e) {
    e.preventDefault();
    let request;
    if (editingVendor) {
      // keep the kiosk and the service types the vendor already has
      const data = {
        ...form,
        kiosk: editingVendor.kiosk,
        serviceTypes: editingVendor.serviceTypes,
      };
      request = updateVendor(editingVendor.id, data);
    } else {
      request = createVendor(form);
    }

    request
      .then((res) => {
        setMessage({ text: res.data, ok: true });
        resetForm();
        loadVendors();
      })
      .catch((err) => setMessage({ text: readError(err), ok: false }));
  }

  function handleEdit(v) {
    setForm({
      businessName: v.businessName,
      ownerName: v.ownerName,
      phone: v.phone,
    });
    setEditingVendor(v);
  }

  function handleDelete(id) {
    if (!window.confirm("Delete this vendor?")) return;
    deleteVendor(id)
      .then((res) => {
        setMessage({ text: res.data, ok: true });
        loadVendors();
      })
      .catch((err) => setMessage({ text: readError(err), ok: false }));
  }

  return (
    <div>
      <h2>Vendors</h2>

      {message && (
        <p className={message.ok ? "msg-ok" : "msg-err"}>{message.text}</p>
      )}

      <form onSubmit={handleSubmit}>
        <input
          name="businessName"
          placeholder="Business name"
          value={form.businessName}
          onChange={handleChange}
          required
        />
        <input
          name="ownerName"
          placeholder="Owner name"
          value={form.ownerName}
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
        <button type="submit">{editingVendor ? "Update" : "Save"}</button>
        {editingVendor && (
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
              <th>Business name</th>
              <th>Owner name</th>
              <th>Phone</th>
              <th>Kiosk</th>
              <th>Service types</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {vendors.map((v) => (
              <tr key={v.id}>
                <td>
                  <Link to={"/vendors/" + v.id}>{v.businessName}</Link>
                </td>
                <td>{v.ownerName}</td>
                <td>{v.phone}</td>
                <td>{v.kiosk ? v.kiosk.kioskNumber : "-"}</td>
                <td>{v.serviceTypes.map((c) => c.name).join(", ")}</td>
                <td>
                  <button onClick={() => handleEdit(v)}>Edit</button>
                  <button onClick={() => handleDelete(v.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
