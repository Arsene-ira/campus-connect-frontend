import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import {
  getReviewsOfStudent,
  deleteServiceReview,
} from "../services/serviceReviewService";
import { readError } from "../api/api";

export default function StudentHistoryPage() {
  const { studentNumber } = useParams();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [message, setMessage] = useState(null); // { text, ok }

  function loadReviews() {
    setLoading(true);
    getReviewsOfStudent(studentNumber)
      .then((res) => {
        setReviews(res.data);
        setLoadError("");
      })
      .catch((err) => setLoadError(readError(err)))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    loadReviews();
  }, [studentNumber]);

  function handleDelete(id) {
    if (!window.confirm("Delete this service review?")) return;
    deleteServiceReview(id)
      .then((res) => {
        setMessage({ text: res.data, ok: true });
        loadReviews();
      })
      .catch((err) => setMessage({ text: readError(err), ok: false }));
  }

  return (
    <div>
      <h2>Service reviews of student {studentNumber}</h2>

      {message && (
        <p className={message.ok ? "msg-ok" : "msg-err"}>{message.text}</p>
      )}

      {loading && <p>Loading...</p>}
      {loadError && <p className="msg-err">{loadError}</p>}

      {!loading && !loadError && reviews.length === 0 && (
        <p>No service review yet</p>
      )}

      {!loading && !loadError && reviews.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Review date</th>
              <th>Title</th>
              <th>Comment</th>
              <th>Rating</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {reviews.map((r) => (
              <tr key={r.id}>
                <td>{r.reviewDate}</td>
                <td>{r.title}</td>
                <td>{r.comment}</td>
                <td>{r.rating}</td>
                <td>
                  <button onClick={() => handleDelete(r.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <p>
        <Link to="/students">Back to students</Link>
      </p>
    </div>
  );
}
