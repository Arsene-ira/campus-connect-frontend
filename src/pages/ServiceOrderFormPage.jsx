import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router";
import { getAllStudents } from "../services/studentService";
import { getAllVendors } from "../services/vendorService";
import { createServiceOrder } from "../services/serviceOrderService";
import { readError } from "../api/api";

const emptyForm = {
  studentId: "",
  vendorId: "",
  orderDate: "",
  description: "",
  price: "",
};

export default function ServiceOrderFormPage() {
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  // R11.1: when the page opens, load the two lists for the dropdowns
  useEffect(() => {
    getAllStudents()
      .then((res) => setStudents(res.data))
      .catch((err) => setError(readError(err)));
    getAllVendors()
      .then((res) => setVendors(res.data))
      .catch((err) => setError(readError(err)));
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const data = {
      orderDate: form.orderDate,
      description: form.description,
      price: Number(form.price),
      student: { id: form.studentId },
      vendor: { id: form.vendorId },
    };

    createServiceOrder(data)
      .then(() => navigate("/service-orders")) // R11.5: success -> back to the list
      .catch((err) => setError(readError(err))); // R11.4: refused -> stay, show in red
  }

  return (
    <div>
      <h2>New service order</h2>

      {error && <p className="msg-err">{error}</p>}

      <form onSubmit={handleSubmit}>
        <p>
          <select
            name="studentId"
            value={form.studentId}
            onChange={handleChange}
            required
          >
            <option value="">-- Choose a student --</option>
            {students.map((s) => (
              <option key={s.id} value={s.id}>
                {s.firstName} {s.lastName}
              </option>
            ))}
          </select>
        </p>
        <p>
          <select
            name="vendorId"
            value={form.vendorId}
            onChange={handleChange}
            required
          >
            <option value="">-- Choose a vendor --</option>
            {vendors.map((v) => (
              <option key={v.id} value={v.id}>
                {v.businessName}
              </option>
            ))}
          </select>
        </p>
        <p>
          <input
            type="date"
            name="orderDate"
            value={form.orderDate}
            onChange={handleChange}
            required
          />
        </p>
        <p>
          <input
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            required
          />
        </p>
        <p>
          <input
            type="number"
            step="any"
            name="price"
            placeholder="Price"
            value={form.price}
            onChange={handleChange}
            required
          />
        </p>
        <button type="submit">Save</button>
      </form>

      <p>
        <Link to="/service-orders">Back to service orders</Link>
      </p>
    </div>
  );
}
