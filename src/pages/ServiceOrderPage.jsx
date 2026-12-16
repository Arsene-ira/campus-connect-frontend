import { useState, useEffect } from "react";
import { Link } from "react-router";
import {
  getAllServiceOrders,
  getServiceOrdersByStatus,
  changeServiceOrderStatus,
  deleteServiceOrder,
} from "../services/serviceOrderService";
import { readError } from "../api/api";

const statusColors = {
  REQUESTED: "orange",
  ACCEPTED: "blue",
  DELIVERED: "green",
  DECLINED: "red",
};

// which buttons each status gets; DELIVERED and DECLINED are missing on purpose
const nextStatuses = {
  REQUESTED: ["ACCEPTED", "DECLINED"],
  ACCEPTED: ["DELIVERED", "DECLINED"],
};

export default function ServiceOrderPage() {
  const [orders, setOrders] = useState([]);
  const [status, setStatus] = useState("All");
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [message, setMessage] = useState(null); // { text, ok }

  function loadOrders() {
    setLoading(true);
    const request =
      status === "All"
        ? getAllServiceOrders()
        : getServiceOrdersByStatus(status);

    request
      .then((res) => {
        setOrders(res.data);
        setLoadError("");
      })
      .catch((err) => setLoadError(readError(err)))
      .finally(() => setLoading(false));
  }

  // runs on first display and every time the choice changes
  useEffect(() => {
    loadOrders();
  }, [status]);

  function handleStatus(id, newStatus) {
    changeServiceOrderStatus(id, newStatus)
      .then((res) => {
        setMessage({ text: res.data, ok: true });
        loadOrders();
      })
      .catch((err) => setMessage({ text: readError(err), ok: false }));
  }

  function handleDelete(id) {
    if (!window.confirm("Delete this service order?")) return;
    deleteServiceOrder(id)
      .then((res) => {
        setMessage({ text: res.data, ok: true });
        loadOrders();
      })
      .catch((err) => setMessage({ text: readError(err), ok: false }));
  }

  return (
    <div>
      <h2>Service orders</h2>

      {message && (
        <p className={message.ok ? "msg-ok" : "msg-err"}>{message.text}</p>
      )}

      <p>
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="All">All</option>
          <option value="REQUESTED">REQUESTED</option>
          <option value="ACCEPTED">ACCEPTED</option>
          <option value="DELIVERED">DELIVERED</option>
          <option value="DECLINED">DECLINED</option>
        </select>{" "}
        <Link to="/service-orders/new">+ New service order</Link>
      </p>

      {loading && <p>Loading...</p>}
      {loadError && <p className="msg-err">{loadError}</p>}

      {!loading && !loadError && orders.length === 0 && (
        <p>No service orders found</p>
      )}

      {!loading && !loadError && orders.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Order date</th>
              <th>Student</th>
              <th>Vendor</th>
              <th>Description</th>
              <th>Price</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id}>
                <td>
                  <Link to={"/service-orders/" + o.id}>{o.orderDate}</Link>
                </td>
                <td>
                  {o.student.firstName} {o.student.lastName}
                </td>
                <td>{o.vendor.businessName}</td>
                <td>{o.description}</td>
                <td>{o.price}</td>
                <td
                  style={{ color: statusColors[o.status], fontWeight: "bold" }}
                >
                  {o.status}
                </td>
                <td>
                  {(nextStatuses[o.status] || []).map((s) => (
                    <button key={s} onClick={() => handleStatus(o.id, s)}>
                      {s}
                    </button>
                  ))}
                  <button onClick={() => handleDelete(o.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
