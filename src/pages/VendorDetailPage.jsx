import {
  getVendorById,
  addServiceTypeToVendor,
  changeVendorKiosk,
} from "../services/vendorService";
import { getAllServiceTypes } from "../services/serviceTypeService";
import { getFreeKiosks } from "../services/kioskService";

export default function VendorDetailPage() {
  const [allTypes, setAllTypes] = useState([]);
  const [freeKiosks, setFreeKiosks] = useState([]);
  const [chosenTypeId, setChosenTypeId] = useState("");
  const [chosenKiosk, setChosenKiosk] = useState("");
  const [message, setMessage] = useState(null); // { text, ok }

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
  function loadFreeKiosks() {
    getFreeKiosks()
      .then((res) => setFreeKiosks(res.data))
      .catch((err) => setMessage({ text: readError(err), ok: false }));
  }

  useEffect(() => {
    getAllServiceTypes()
      .then((res) => setAllTypes(res.data))
      .catch((err) => setMessage({ text: readError(err), ok: false }));
    loadFreeKiosks();
  }, []);

  function handleAddType() {
    addServiceTypeToVendor(id, chosenTypeId)
      .then((res) => {
        setMessage({ text: res.data, ok: true });
        loadVendor();
      })
      .catch((err) => setMessage({ text: readError(err), ok: false }));
  }

  function handleChangeKiosk() {
    changeVendorKiosk(id, chosenKiosk)
      .then((res) => {
        setMessage({ text: res.data, ok: true });
        setChosenKiosk("");
        loadVendor();
        loadFreeKiosks(); // the old kiosk is now free, the new one is taken
      })
      .catch((err) => setMessage({ text: readError(err), ok: false }));
  }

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
      {message && (
        <p className={message.ok ? "msg-ok" : "msg-err"}>{message.text}</p>
      )}

      <p>
        <select
          value={chosenTypeId}
          onChange={(e) => setChosenTypeId(e.target.value)}
        >
          <option value="">-- Choose a service type --</option>
          {allTypes.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name}
            </option>
          ))}
        </select>
        <button onClick={handleAddType} disabled={!chosenTypeId}>
          Add service type
        </button>
      </p>

      <p>
        <select
          value={chosenKiosk}
          onChange={(e) => setChosenKiosk(e.target.value)}
        >
          <option value="">-- Choose a free kiosk --</option>
          {freeKiosks.map((k) => (
            <option key={k.id} value={k.kioskNumber}>
              {k.kioskNumber} - {k.name}
            </option>
          ))}
        </select>
        <button onClick={handleChangeKiosk} disabled={!chosenKiosk}>
          Change kiosk
        </button>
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
