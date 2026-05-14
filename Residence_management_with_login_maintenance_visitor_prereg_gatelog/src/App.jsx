import React, { useState, useEffect, createContext, useContext } from "react";
import {
  HashRouter as Router,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from "react-router-dom";

const USERS = [
  { id: 1, username: "admin",   password: "789admin",  role: "admin",    name: "Admin",             flat: null   },
  { id: 2, username: "ganesh",  password: "ganesh007", role: "resident", name: "Ganesh Balaji",     flat: "G-18" },
  { id: 3, username: "kohli",   password: "vk18",      role: "resident", name: "Virat Kohli",       flat: "V-07" },
  { id: 4, username: "vijay",   password: "jv10",      role: "resident", name: "Joseph Vijay",      flat: "J-11" },
  { id: 5, username: "ronaldo", password: "cr7",       role: "resident", name: "Cristiano Ronaldo", flat: "R-13" },
];

const STARTING_RESIDENTS = [
  { id: 2, name: "Ganesh Balaji",     flat: "G-18" },
  { id: 3, name: "Virat Kohli",       flat: "V-07" },
  { id: 4, name: "Joseph Vijay",      flat: "J-11" },
  { id: 5, name: "Cristiano Ronaldo", flat: "R-13" },
];

const COMPLAINT_CATEGORIES = ["Cleaning", "Electrical", "Plumbing", "Security", "Other"];
const VISITOR_PURPOSES     = ["Delivery", "Guest", "Service", "Other"];

function saveData(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}
function loadData(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch { return fallback; }
}

const AuthCtx = createContext(null);
const DataCtx = createContext(null);
function useAuth() { return useContext(AuthCtx); }
function useData() { return useContext(DataCtx); }

export default function App() {
  const [currentUser, setCurrentUser] = useState(() => loadData("rms_user", null));
  const [residents,   setResidentsRaw]  = useState(() => loadData("rms_residents",  STARTING_RESIDENTS));
  const [complaints,  setComplaintsRaw] = useState(() => loadData("rms_complaints", []));
  const [visitors,    setVisitorsRaw]   = useState(() => loadData("rms_visitors",   []));

  const setResidents  = (v) => { setResidentsRaw(v);  saveData("rms_residents",  v); };
  const setComplaints = (v) => { setComplaintsRaw(v); saveData("rms_complaints", v); };
  const setVisitors   = (v) => { setVisitorsRaw(v);   saveData("rms_visitors",   v); };

  const login  = (user) => { setCurrentUser(user); saveData("rms_user", user); };
  const logout = ()     => { setCurrentUser(null); localStorage.removeItem("rms_user"); };

  return (
    <AuthCtx.Provider value={{ currentUser, login, logout }}>
      <DataCtx.Provider value={{ residents, setResidents, complaints, setComplaints, visitors, setVisitors }}>
        <Router>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/admin/*" element={
              currentUser?.role === "admin" ? <AdminLayout /> : <Navigate to="/login" replace />
            } />
            <Route path="/resident/*" element={
              currentUser?.role === "resident" ? <ResidentLayout /> : <Navigate to="/login" replace />
            } />
            <Route path="*" element={
              currentUser
                ? <Navigate to={currentUser.role === "admin" ? "/admin/residents" : "/resident/complaints"} replace />
                : <Navigate to="/login" replace />
            } />
          </Routes>
        </Router>
      </DataCtx.Provider>
    </AuthCtx.Provider>
  );
}


function LoginPage() {
  const { currentUser, login } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]       = useState("");

  useEffect(() => {
    if (currentUser) {
      navigate(currentUser.role === "admin" ? "/admin/residents" : "/resident/complaints", { replace: true });
    }
  }, [currentUser]);

  function handleLogin() {
    const u = USERS.find((u) => u.username === username && u.password === password);
    if (!u) { setError("Wrong username or password, try again."); return; }
    setError("");
    login(u);
    navigate(u.role === "admin" ? "/admin/residents" : "/resident/complaints", { replace: true });
  }

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center",
      justifyContent: "center", padding: 16,
      background: "linear-gradient(135deg, #e16136 0%, #ddadf5 100%)"
    }}>
      <div style={{
        width: "100%", maxWidth: 400, background: "#393636",
        borderRadius: 16, padding: 40, boxShadow: "0 8px 32px rgba(0,0,0,0.3)"
      }}>
        <div style={{ textAlign: "center", marginBottom: 4, fontSize: 22, fontWeight: 800, color: "#f0f4f8" }}>
          Residence Management System
        </div>
        <div style={{ textAlign: "center", marginBottom: 28, fontSize: 12, color: "#a0aec0" }}>
          Login &amp; Maintenance Complaint &amp; Visitor Pre-Registration Gate Log
        </div>

        {error && (
          <div style={{ background: "#fff5f5", border: "1px solid #fed7d7", color: "#c53030", padding: "10px 14px", borderRadius: 8, fontSize: 13, marginBottom: 14 }}>
            ⚠️ {error}
          </div>
        )}

        <label style={{ display: "block", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "#a0aec0", marginBottom: 5 }}>
          Username
        </label>
        <input
          style={{ width: "100%", padding: "10px 14px", background: "#1a202c", border: "1.5px solid #4a5568", borderRadius: 8, color: "#f0f4f8", fontSize: 13, outline: "none", boxSizing: "border-box", marginBottom: 14, fontFamily: "inherit" }}
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <label style={{ display: "block", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "#a0aec0", marginBottom: 5 }}>
          Password
        </label>
        <input
          style={{ width: "100%", padding: "10px 14px", background: "#1a202c", border: "1.5px solid #4a5568", borderRadius: 8, color: "#f0f4f8", fontSize: 13, outline: "none", boxSizing: "border-box", marginBottom: 24, fontFamily: "inherit" }}
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleLogin()}
        />

        <button
          onClick={handleLogin}
          style={{ width: "100%", background: "#4c51bf", color: "#fff", border: "none", borderRadius: 8, padding: "11px", fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}
        >
          Sign In
        </button>

        <div style={{ marginTop: 20, background: "#1a202c", border: "1px solid #4a5568", borderRadius: 8, padding: 12 }}>
          <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "#a0aec0", marginBottom: 8 }}>
            Try this to login...
          </div>
          {USERS.map((u) => (
            <div key={u.id} style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4, fontSize: 11, color: "#a0aec0" }}>
              <strong style={{ color: "#e2e8f0" }}>{u.username}</strong>
              <span>/</span>
              <span>{u.password}</span>
              <span style={{
                marginLeft: "auto", padding: "2px 8px", borderRadius: 20, fontSize: 10, fontWeight: 700, textTransform: "uppercase",
                ...(u.role === "admin"
                  ? { background: "#faf5ff", color: "#553c9a", border: "1px solid #d6bcfa" }
                  : { background: "#f0fff4", color: "#276749", border: "1px solid #9ae6b4" })
              }}>
                {u.role}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


function Topbar({ activeTab, setActiveTab, tabs }) {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() { logout(); navigate("/login", { replace: true }); }

  return (
    <>
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 24px", position: "sticky", top: 0, zIndex: 50,
        background: "#fff", borderBottom: "1px solid #e2e8f0", height: 60,
        boxShadow: "0 1px 8px rgba(0,0,0,0.06)"
      }}>
        <span style={{ fontSize: 18, fontWeight: 800, color: "#4c51bf" }}>Residence Management</span>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ background: "#edf2f7", border: "1px solid #e2e8f0", color: "#4a5568", fontSize: 11, fontWeight: 600, padding: "3px 12px", borderRadius: 20 }}>
            {currentUser.name}
          </span>
          <span style={{
            fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 20, textTransform: "uppercase",
            ...(currentUser.role === "admin"
              ? { background: "#faf5ff", color: "#553c9a", border: "1px solid #d6bcfa" }
              : { background: "#f0fff4", color: "#276749", border: "1px solid #9ae6b4" })
          }}>
            {currentUser.role}
          </span>
          <button
            onClick={handleLogout}
            style={{ background: "transparent", border: "1.5px solid #e2e8f0", color: "#718096", fontSize: 11, fontWeight: 600, padding: "5px 12px", borderRadius: 8, cursor: "pointer", fontFamily: "inherit" }}
          >
            Logout
          </button>
        </div>
      </div>

      <div style={{ maxWidth: 860, margin: "0 auto", padding: "24px 20px 0" }}>
        <div style={{ display: "flex", gap: 4, background: "#edf2f7", borderRadius: 12, padding: 4, marginBottom: 20 }}>
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => { setActiveTab(t.key); navigate(t.path); }}
              style={{
                flex: 1, borderRadius: 8, padding: "8px 12px", fontSize: 13,
                fontWeight: 600, border: "none", cursor: "pointer", fontFamily: "inherit",
                ...(activeTab === t.key
                  ? { background: "#4c51bf", color: "#fff", boxShadow: "0 1px 4px rgba(0,0,0,0.15)" }
                  : { background: "transparent", color: "#4a5568" })
              }}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}


function AdminLayout() {
  const navigate = useNavigate();
  const path = window.location.hash.replace("#", "");
  const tabFromPath = path.includes("complaints") ? "complaints" : path.includes("visitors") ? "visitors" : "residents";
  const [activeTab, setActiveTab] = useState(tabFromPath);

  const tabs = [
    { key: "residents",  label: " Residents",  path: "/admin/residents"  },
    { key: "complaints", label: " Complaints", path: "/admin/complaints" },
    { key: "visitors",   label: " Gate Log",   path: "/admin/visitors"   },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#e3e1d7", fontFamily: "'Segoe UI', Tahoma, sans-serif", color: "#1a202c" }}>
      <Topbar activeTab={activeTab} setActiveTab={setActiveTab} tabs={tabs} />
      <div style={{ maxWidth: 860, margin: "0 auto", padding: "0 20px 28px" }}>
        <Routes>
          <Route path="residents"  element={<AdminResidents />} />
          <Route path="complaints" element={<AdminComplaints />} />
          <Route path="visitors"   element={<AdminVisitors />} />
          <Route path="*"          element={<Navigate to="/admin/residents" replace />} />
        </Routes>
      </div>
    </div>
  );
}


function ResidentLayout() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const path = window.location.hash.replace("#", "");
  const tabFromPath = path.includes("visitors") ? "visitors" : "complaints";
  const [activeTab, setActiveTab] = useState(tabFromPath);

  const tabs = [
    { key: "complaints", label: " Complaints", path: "/resident/complaints" },
    { key: "visitors",   label: " Visitors",   path: "/resident/visitors"   },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#e3e1d7", fontFamily: "'Segoe UI', Tahoma, sans-serif", color: "#1a202c" }}>
      <Topbar activeTab={activeTab} setActiveTab={setActiveTab} tabs={tabs} />
      <div style={{ maxWidth: 860, margin: "0 auto", padding: "0 20px 28px" }}>
        <div style={{ background: "linear-gradient(135deg, #667eea, #764ba2)", borderRadius: 12, padding: "18px 20px", marginBottom: 20, color: "#fff" }}>
          <div style={{ fontSize: 22, fontWeight: 800, marginBottom: 4 }}>Flat {currentUser.flat}</div>
          <div style={{ fontSize: 13, opacity: 0.9 }}>Manage your complaints and visitor registrations</div>
        </div>
        <Routes>
          <Route path="complaints" element={<ResidentComplaints user={currentUser} />} />
          <Route path="visitors"   element={<ResidentVisitors user={currentUser} />} />
          <Route path="*"          element={<Navigate to="/resident/complaints" replace />} />
        </Routes>
      </div>
    </div>
  );
}


const card = { background: "#fff", borderRadius: 12, padding: 24, marginBottom: 20, boxShadow: "0 2px 12px rgba(0,0,0,0.07)", border: "1px solid #e2e8f0" };
const cardTitle = { fontSize: 16, fontWeight: 700, marginBottom: 16, color: "#2d3748" };
const inp = { width: "100%", padding: "10px 14px", border: "1.5px solid #e2e8f0", borderRadius: 8, fontSize: 13, color: "#1a202c", background: "#fff", outline: "none", boxSizing: "border-box", fontFamily: "inherit" };
const fieldLabel = { display: "block", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "#718096", marginBottom: 6 };
const fieldGroup = { marginBottom: 16 };
const btnPrimary = { background: "#4c51bf", color: "#fff", border: "none", borderRadius: 8, padding: "10px 22px", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" };
const btnRed    = { background: "#fff5f5", color: "#e53e3e", border: "1.5px solid #fed7d7", borderRadius: 8, padding: "6px 12px", fontSize: 11, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" };
const btnOrange = { background: "#fffbeb", color: "#b7791f", border: "1.5px solid #fef3c7", borderRadius: 8, padding: "6px 12px", fontSize: 11, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" };
const btnGreen  = { background: "#f0fff4", color: "#276749", border: "1.5px solid #9ae6b4", borderRadius: 8, padding: "6px 12px", fontSize: 11, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" };
const errorMsg   = { background: "#fff5f5", border: "1px solid #fed7d7", color: "#c53030", padding: "10px 14px", borderRadius: 8, fontSize: 12, marginBottom: 14 };
const successMsg = { background: "#f0fff4", border: "1px solid #9ae6b4", color: "#276749", padding: "10px 14px", borderRadius: 8, fontSize: 12, marginBottom: 14 };
const flatChip   = { display: "inline-block", background: "#ebf4ff", color: "#2b6cb0", border: "1px solid #bee3f8", padding: "2px 8px", borderRadius: 20, fontSize: 11, fontWeight: 600, marginLeft: 8 };
const catChip    = { background: "#e9d8fd", color: "#553c9a", border: "1px solid #d6bcfa", padding: "2px 8px", borderRadius: 20, fontSize: 10, fontWeight: 700 };
const purposeChip= { background: "#e6fffa", color: "#234e52", border: "1px solid #81e6d9", padding: "2px 8px", borderRadius: 20, fontSize: 10, fontWeight: 700 };
const emptyState = { textAlign: "center", padding: "24px", color: "#a0aec0", fontSize: 12 };
const cCard      = { padding: "13px 15px", background: "#f7fafc", borderRadius: 9, border: "1px solid #e2e8f0", marginBottom: 10 };
const cMeta      = { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 6, marginBottom: 6 };
const cDesc      = { fontSize: 12, color: "#4a5568", lineHeight: 1.5 };
const actionBtns = { display: "flex", gap: 6, marginTop: 8, flexWrap: "wrap" };
const twoCol     = { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 4 };
const statsRow   = { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginBottom: 20 };
const statBox    = { background: "#fff", border: "1px solid #e2e8f0", borderRadius: 12, padding: "14px 16px", textAlign: "center", boxShadow: "0 1px 6px rgba(0,0,0,0.05)" };
const statLabel  = { fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "#a0aec0", marginTop: 4 };

function badge(status) {
  const m = {
    "Open":        { bg: "#fff5f5", color: "#c53030", border: "#fed7d7" },
    "In Progress": { bg: "#fffbeb", color: "#b7791f", border: "#fef3c7" },
    "Resolved":    { bg: "#f0fff4", color: "#276749", border: "#9ae6b4" },
    "Expected":    { bg: "#ebf8ff", color: "#2b6cb0", border: "#bee3f8" },
    "Arrived":     { bg: "#f0fff4", color: "#276749", border: "#9ae6b4" },
    "Denied":      { bg: "#fff5f5", color: "#e53e3e", border: "#fed7d7" },
  };
  const c = m[status] || m["Open"];
  return { background: c.bg, color: c.color, border: `1px solid ${c.border}`, padding: "2px 8px", borderRadius: 20, fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.04em" };
}


function AdminResidents() {
  const { residents, setResidents, complaints, setComplaints, visitors, setVisitors } = useData();
  const [newName, setNewName] = useState("");
  const [newFlat, setNewFlat] = useState("");
  const [formError,   setFormError]   = useState("");
  const [formSuccess, setFormSuccess] = useState("");

  function handleAddResident() {
    setFormError(""); setFormSuccess("");
    if (!newName.trim() || !newFlat.trim()) { setFormError("Please fill both Name and Flat Number."); return; }
    if (residents.find((r) => r.flat.toLowerCase() === newFlat.trim().toLowerCase())) {
      setFormError(`Flat "${newFlat.trim()}" already exists.`); return;
    }
    setResidents([...residents, { id: Date.now(), name: newName.trim(), flat: newFlat.trim() }]);
    setNewName(""); setNewFlat("");
    setFormSuccess("Resident added successfully!"); setTimeout(() => setFormSuccess(""), 3000);
  }

  function handleDeleteResident(id) {
    setResidents(residents.filter((r) => r.id !== id));
    setComplaints(complaints.filter((c) => c.residentId !== id));
    setVisitors(visitors.filter((v) => v.residentId !== id));
  }

  return (
    <>
      <div style={card}>
        <div style={cardTitle}> Add New Resident</div>
        {formError   && <div style={errorMsg}>⚠️ {formError}</div>}
        {formSuccess && <div style={successMsg}>✅ {formSuccess}</div>}
        <div style={twoCol}>
          <div style={fieldGroup}>
            <label style={fieldLabel}>Full Name</label>
            <input style={inp} value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="e.g. Messi" />
          </div>
          <div style={fieldGroup}>
            <label style={fieldLabel}>Flat Number</label>
            <input style={inp} value={newFlat} onChange={(e) => setNewFlat(e.target.value)} placeholder="e.g. M-10" />
          </div>
        </div>
        <button style={btnPrimary} onClick={handleAddResident}>Add Resident</button>
      </div>

      <div style={card}>
        <div style={cardTitle}> All Residents ({residents.length})</div>
        {residents.length === 0
          ? <div style={emptyState}>No residents added yet.</div>
          : residents.map((r) => (
            <div key={r.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: "#f7fafc", border: "1px solid #e2e8f0", borderRadius: 8, padding: "10px 14px", marginBottom: 8 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg, #667eea, #764ba2)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 14, flexShrink: 0 }}>
                  {r.name[0]}
                </div>
                <div>
                  <span style={{ fontWeight: 600, fontSize: 13, color: "#2d3748" }}>{r.name}</span>
                  <span style={flatChip}>Flat {r.flat}</span>
                </div>
              </div>
              <button style={btnRed} onClick={() => handleDeleteResident(r.id)}>Remove</button>
            </div>
          ))}
      </div>
    </>
  );
}


function AdminComplaints() {
  const { complaints, setComplaints } = useData();
  const openCount       = complaints.filter((c) => c.status === "Open").length;
  const inProgressCount = complaints.filter((c) => c.status === "In Progress").length;
  const resolvedCount   = complaints.filter((c) => c.status === "Resolved").length;

  function handleStatusChange(id, val) {
    setComplaints(complaints.map((c) => c.id === id ? { ...c, status: val } : c));
  }

  return (
    <>
      <div style={statsRow}>
        <div style={statBox}><div style={{ fontSize: 32, fontWeight: 800, color: "#e53e3e" }}>{openCount}</div><div style={statLabel}>Open</div></div>
        <div style={statBox}><div style={{ fontSize: 32, fontWeight: 800, color: "#d69e2e" }}>{inProgressCount}</div><div style={statLabel}>In Progress</div></div>
        <div style={statBox}><div style={{ fontSize: 32, fontWeight: 800, color: "#38a169" }}>{resolvedCount}</div><div style={statLabel}>Resolved</div></div>
      </div>
      <div style={card}>
        <div style={cardTitle}> All Complaints ({complaints.length})</div>
        {complaints.length === 0
          ? <div style={emptyState}>No complaints raised yet.</div>
          : complaints.map((c) => (
            <div key={c.id} style={cCard}>
              <div style={cMeta}>
                <strong style={{ fontSize: 12, color: "#2d3748" }}>{c.residentName}</strong>
                <span style={flatChip}>Flat {c.flat}</span>
                <span style={catChip}>{c.category}</span>
                <span style={badge(c.status)}>{c.status}</span>
                <span style={{ fontSize: 10, color: "#a0aec0", marginLeft: "auto" }}>{c.date}</span>
              </div>
              <div style={cDesc}>{c.description}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 8, fontSize: 11, color: "#718096" }}>
                <span>Change status:</span>
                <select
                  style={{ border: "1px solid #e2e8f0", borderRadius: 6, padding: "4px 8px", fontSize: 11, color: "#2d3748", background: "#fff", fontFamily: "inherit", cursor: "pointer" }}
                  value={c.status}
                  onChange={(e) => handleStatusChange(c.id, e.target.value)}
                >
                  <option>Open</option>
                  <option>In Progress</option>
                  <option>Resolved</option>
                </select>
              </div>
            </div>
          ))}
      </div>
    </>
  );
}


function AdminVisitors() {
  const { visitors, setVisitors } = useData();
  const expectedCount = visitors.filter((v) => v.status === "Expected").length;
  const arrivedCount  = visitors.filter((v) => v.status === "Arrived").length;
  const deniedCount   = visitors.filter((v) => v.status === "Denied").length;

  function handleStatusChange(id, val) {
    setVisitors(visitors.map((v) => v.id === id ? { ...v, status: val } : v));
  }

  return (
    <>
      <div style={statsRow}>
        <div style={statBox}><div style={{ fontSize: 32, fontWeight: 800, color: "#2b6cb0" }}>{expectedCount}</div><div style={statLabel}>Expected</div></div>
        <div style={statBox}><div style={{ fontSize: 32, fontWeight: 800, color: "#38a169" }}>{arrivedCount}</div><div style={statLabel}>Arrived</div></div>
        <div style={statBox}><div style={{ fontSize: 32, fontWeight: 800, color: "#e53e3e" }}>{deniedCount}</div><div style={statLabel}>Denied</div></div>
      </div>
      <div style={card}>
        <div style={cardTitle}> All Visitor Registrations ({visitors.length})</div>
        {visitors.length === 0
          ? <div style={emptyState}>No visitors registered yet.</div>
          : visitors.map((v) => (
            <VisitorCard key={v.id} v={v} onStatus={handleStatusChange} showResident={true} />
          ))}
      </div>
    </>
  );
}


function VisitorCard({ v, onStatus, onDelete, showResident }) {
  return (
    <div style={cCard}>
      <div style={cMeta}>
        <strong style={{ fontSize: 12, color: "#2d3748" }}> {v.visitorName}</strong>
        <span style={purposeChip}>{v.purpose}</span>
        <span style={badge(v.status)}>{v.status}</span>
        <span style={{ fontSize: 10, color: "#a0aec0", marginLeft: "auto" }}>Expected: {v.expectedDate}</span>
      </div>
      {showResident ? (
        <div style={cDesc}>
          Registered by <strong style={{ color: "#4a5568" }}>{v.residentName}</strong>
          <span style={flatChip}>Flat {v.flat}</span>
          {" · "} Registered on {v.registeredOn}
        </div>
      ) : (
        <div style={cDesc}>Registered on {v.registeredOn}</div>
      )}
      <div style={actionBtns}>
        <button
          style={v.status === "Arrived" ? { ...btnGreen, opacity: 0.5, cursor: "default" } : btnGreen}
          onClick={() => v.status !== "Arrived" && onStatus(v.id, "Arrived")}
        >✅ Mark Arrived</button>
        <button
          style={v.status === "Denied" ? { ...btnRed, opacity: 0.5, cursor: "default" } : btnRed}
          onClick={() => v.status !== "Denied" && onStatus(v.id, "Denied")}
        >🚫 Deny Entry</button>
        {v.status !== "Expected" && (
          <button style={btnOrange} onClick={() => onStatus(v.id, "Expected")}>🔄 Reset</button>
        )}
        {onDelete && v.status === "Expected" && (
          <button style={btnRed} onClick={() => onDelete(v.id)}>✗ Cancel</button>
        )}
      </div>
    </div>
  );
}


function ResidentComplaints({ user }) {
  const { complaints, setComplaints } = useData();
  const [category,    setCategory]    = useState("Plumbing");
  const [description, setDescription] = useState("");
  const [cFormError,   setCFormError]   = useState("");
  const [cFormSuccess, setCFormSuccess] = useState("");

  const myComplaints = complaints.filter((c) => c.residentId === user.id);

  function handleRaiseComplaint() {
    setCFormError(""); setCFormSuccess("");
    if (!description.trim()) { setCFormError("Please describe the issue before submitting."); return; }
    setComplaints([...complaints, {
      id: Date.now(), residentId: user.id, residentName: user.name, flat: user.flat,
      category, description: description.trim(),
      date: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
      status: "Open",
    }]);
    setDescription("");
    setCFormSuccess("Your complaint has been submitted!"); setTimeout(() => setCFormSuccess(""), 3000);
  }

  return (
    <>
      <div style={card}>
        <div style={cardTitle}> Raise a Complaint</div>
        {cFormError   && <div style={errorMsg}>⚠️ {cFormError}</div>}
        {cFormSuccess && <div style={successMsg}>✅ {cFormSuccess}</div>}
        <div style={fieldGroup}>
          <label style={fieldLabel}>Category</label>
          <select style={inp} value={category} onChange={(e) => setCategory(e.target.value)}>
            {COMPLAINT_CATEGORIES.map((cat) => <option key={cat}>{cat}</option>)}
          </select>
        </div>
        <div style={fieldGroup}>
          <label style={fieldLabel}>Description</label>
          <textarea style={{ ...inp, minHeight: 90, resize: "vertical" }} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Describe the problem in detail..." />
        </div>
        <button style={btnPrimary} onClick={handleRaiseComplaint}>Submit Complaint</button>
      </div>

      <div style={card}>
        <div style={cardTitle}> My Complaints ({myComplaints.length})</div>
        {myComplaints.length === 0
          ? <div style={emptyState}>You have not raised any complaints yet.</div>
          : myComplaints.map((c) => (
            <div key={c.id} style={cCard}>
              <div style={cMeta}>
                <span style={catChip}>{c.category}</span>
                <span style={badge(c.status)}>{c.status}</span>
                <span style={{ fontSize: 10, color: "#a0aec0", marginLeft: "auto" }}>{c.date}</span>
              </div>
              <div style={cDesc}>{c.description}</div>
            </div>
          ))}
      </div>
    </>
  );
}


function ResidentVisitors({ user }) {
  const { visitors, setVisitors } = useData();
  const [visitorName,  setVisitorName]  = useState("");
  const [purpose,      setPurpose]      = useState("Guest");
  const [expectedDate, setExpectedDate] = useState("");
  const [vFormError,   setVFormError]   = useState("");
  const [vFormSuccess, setVFormSuccess] = useState("");

  const myVisitors = visitors.filter((v) => v.residentId === user.id);

  function handleRegisterVisitor() {
    setVFormError(""); setVFormSuccess("");
    if (!visitorName.trim()) { setVFormError("Please enter the visitor's name."); return; }
    if (!expectedDate)       { setVFormError("Please select an expected date."); return; }
    setVisitors([...visitors, {
      id: Date.now(), residentId: user.id, residentName: user.name, flat: user.flat,
      visitorName: visitorName.trim(), purpose, expectedDate,
      registeredOn: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
      status: "Expected",
    }]);
    setVisitorName(""); setExpectedDate("");
    setVFormSuccess("Visitor registered successfully!"); setTimeout(() => setVFormSuccess(""), 3000);
  }

  function handleStatusChange(id, val) {
    setVisitors(visitors.map((v) => v.id === id ? { ...v, status: val } : v));
  }

  function handleCancelVisitor(id) {
    setVisitors(visitors.filter((v) => v.id !== id));
  }

  return (
    <>
      <div style={card}>
        <div style={cardTitle}> Register a Visitor</div>
        {vFormError   && <div style={errorMsg}>⚠️ {vFormError}</div>}
        {vFormSuccess && <div style={successMsg}>✅ {vFormSuccess}</div>}
        <div style={twoCol}>
          <div style={fieldGroup}>
            <label style={fieldLabel}>Visitor Name</label>
            <input style={inp} value={visitorName} onChange={(e) => setVisitorName(e.target.value)} placeholder="e.g. Dhanush" />
          </div>
          <div style={fieldGroup}>
            <label style={fieldLabel}>Purpose of Visit</label>
            <select style={inp} value={purpose} onChange={(e) => setPurpose(e.target.value)}>
              {VISITOR_PURPOSES.map((p) => <option key={p}>{p}</option>)}
            </select>
          </div>
        </div>
        <div style={fieldGroup}>
          <label style={fieldLabel}>Expected Date</label>
          <input style={inp} type="date" value={expectedDate} onChange={(e) => setExpectedDate(e.target.value)} min={new Date().toISOString().split("T")[0]} />
        </div>
        <button style={btnPrimary} onClick={handleRegisterVisitor}>Register Visitor</button>
      </div>

      <div style={card}>
        <div style={cardTitle}> My Registered Visitors ({myVisitors.length})</div>
        {myVisitors.length === 0
          ? <div style={emptyState}>You have not registered any visitors yet.</div>
          : myVisitors.map((v) => (
            <VisitorCard key={v.id} v={v} onStatus={handleStatusChange} onDelete={handleCancelVisitor} showResident={false} />
          ))}
      </div>
    </>
  );
}
