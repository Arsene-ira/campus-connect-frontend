import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import { getServiceOrderById } from "../services/serviceOrderService";
import { createServiceReview } from "../services/serviceReviewService";
import { readError } from "../api/api";

const emptyForm = { title: "", comment: "", rating: "" };

export default function ServiceOrderDetailPage() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState(null); // { text, ok }
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    setLoading(true);
    getServiceOrderById(id)
      .then((res) => {
        setOrder(res.data);
        setError("");
      })
      .catch((err) => {
        setOrder(null);
        setError(readError(err));
      })
      .finally(() => setLoading(false));
  }, [id]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const data = {
      title: form.title,
      comment: form.comment,
      rating: Number(form.rating),
    };

    createServiceReview(id, data)
      .then((res) => {
        setMessage({ text: res.data, ok: true });
        setForm(emptyForm);
      })
      .catch((err) => setMessage({ text: readError(err), ok: false }));
  }

  if (loading) return <p>Loading...</p>;

  if (error) {
    return (
      <div>
        <p className="msg-err">{error}</p>
        <Link to="/service-orders">Back to service orders</Link>
      </div>
    );
  }

  return (
    <div>
      <h2>Service order</h2>
      <p>
        <strong>Order date:</strong> {order.orderDate}
      </p>
      <p>
        <strong>Student:</strong> {order.student.firstName}{" "}
        {order.student.lastName}
      </p>
      <p>
        <strong>Vendor:</strong> {order.vendor.businessName}
      </p>
      <p>
        <strong>Status:</strong> {order.status}
      </p>

      <h3>Write a service review</h3>

      {message && (
        <p className={message.ok ? "msg-ok" : "msg-err"}>{message.text}</p>
      )}

      {order.status === "DELIVERED" ? (
        <form onSubmit={handleSubmit}>
          <p>
            <input
              name="title"
              placeholder="Title"
              value={form.title}
              onChange={handleChange}
              required
            />
          </p>
          <p>
            <input
              name="comment"
              placeholder="Comment"
              value={form.comment}
              onChange={handleChange}
              required
            />
          </p>
          <p>
            <input
              type="number"
              name="rating"
              placeholder="Rating"
              value={form.rating}
              onChange={handleChange}
              required
            />
          </p>
          <button type="submit">Save</button>
        </form>
      ) : (
        <p>Service reviews are only for DELIVERED service orders</p>
      )}

      <p>
        <Link
          to={"/students/" + order.student.studentNumber + "/service-reviews"}
        >
          See all the service reviews of this student
        </Link>
      </p>
      <p>
        <Link to="/service-orders">Back to service orders</Link>
      </p>
    </div>
  );
}
