import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import { getVendorById } from "../services/vendorService";
import { getStudentsOfVendor } from "../services/studentService";
import { readError } from "../api/api";

export default function VendorDetailPage() {
  const { id } = useParams();
  const [vendor, setVendor] = useState(null);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  function loadVendor() {
    setLoading(true);
    getVendorById(id)
      .then((res) => {
        setVendor(res.data);
        setError("");
        return getStudentsOfVendor(id); // second request, after the first one worked
      })
      .then((res) => setStudents(res.data))
      .catch((err) => {
        setVendor(null);
        setError(readError(err));
      })
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    loadVendor();
  }, [id]);

  if (loading && !vendor) return <p>Loading...</p>;

  if (error) {
    return (
      <div>
        <p className="msg-err">{error}</p>
        <Link to="/vendors">Back to vendors</Link>
      </div>
    );
  }

  return (
    <div>
      <h2>{vendor.businessName}</h2>
      <p>
        <strong>Owner:</strong> {vendor.ownerName}
      </p>
      <p>
        <strong>Phone:</strong> {vendor.phone}
      </p>
      <p>
        <strong>Kiosk:</strong>{" "}
        {vendor.kiosk
          ? vendor.kiosk.kioskNumber + " (" + vendor.kiosk.name + ")"
          : "No kiosk"}
      </p>
      <p>
        <strong>Service types:</strong>{" "}
        {vendor.serviceTypes.length > 0
          ? vendor.serviceTypes.map((c) => c.name).join(", ")
          : "None"}
      </p>

      <h3>Students of this vendor</h3>
      {students.length === 0 ? (
        <p>No students yet</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>First name</th>
              <th>Last name</th>
              <th>Student number</th>
              <th>Email</th>
              <th>Phone</th>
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
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <p>
        <Link to="/vendors">Back to vendors</Link>
      </p>
    </div>
  );
}
