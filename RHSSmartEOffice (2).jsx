import { useState } from "react";

// ─── Tabler Icons (inline SVG subset) ───────────────────────────────────────
const Icon = ({ name, size = 16, style = {} }) => {
  const paths = {
    home: "M5 12H3l9-9 9 9h-2M5 12v7a1 1 0 001 1h4v-4h4v4h4a1 1 0 001-1v-7",
    edit: "M9 7H6a2 2 0 00-2 2v9a2 2 0 002 2h9a2 2 0 002-2v-3M9 7l6 6M15 3h3v3L9 15H6v-3z",
    robot: "M12 4a2 2 0 012 2v2H10V6a2 2 0 012-2zM8 8h8v2H8V8zM7 14a5 5 0 0110 0M10 14h4M9 18h6",
    template: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2",
    inbox: "M4 4h16a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2zM4 13h4l2 3h4l2-3h4",
    send: "M10 14L21 3M21 3l-6.5 18-4.5-8-8-4.5z",
    list: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 12h6M9 16h4M9 8h6",
    search: "M11 5a6 6 0 100 12 6 6 0 000-12zM20 20l-3-3",
    chart: "M3 3v18h18M7 16l4-4 4 4 4-4",
    school: "M22 9L12 4 2 9l10 5 10-5zM6 12v5a6 6 0 0012 0v-5",
    settings: "M12 12m-3 0a3 3 0 106 0 3 3 0 10-6 0M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z",
    logout: "M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9",
    bell: "M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9zM13.73 21a2 2 0 01-3.46 0",
    user: "M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 3a4 4 0 100 8 4 4 0 000-8z",
    chevronDown: "M6 9l6 6 6-6",
    menu: "M4 6h16M4 12h16M4 18h16",
    plus: "M12 5v14M5 12h14",
    save: "M17 21H7a2 2 0 01-2-2V5a2 2 0 012-2h7l5 5v11a2 2 0 01-2 2zM17 21v-8H7v8M7 3v5h8",
    printer: "M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2M6 14h12v7H6v-7z",
    upload: "M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12",
    file: "M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8",
    copy: "M8 4H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-2M8 4a2 2 0 012-2h4a2 2 0 012 2v0a2 2 0 01-2 2h-4a2 2 0 01-2-2zM8 12h8M8 16h8",
    download: "M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3",
    lock: "M18 11H6a2 2 0 00-2 2v6a2 2 0 002 2h12a2 2 0 002-2v-6a2 2 0 00-2-2zM8 11V7a4 4 0 018 0v4",
    trendingUp: "M23 6l-9.5 9.5-5-5L1 18M17 6h6v6",
    alertCircle: "M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10zM12 8v4M12 16h.01",
    check: "M20 6L9 17l-5-5",
    x: "M18 6L6 18M6 6l12 12",
    mail: "M4 4h16a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2zM22 6l-10 7L2 6",
    fileText: "M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8",
    analytics: "M9 19V6l12-3v13M9 19c0 1.1-.9 2-2 2s-2-.9-2-2 .9-2 2-2 2 .9 2 2zM21 16c0 1.1-.9 2-2 2s-2-.9-2-2 .9-2 2-2 2 .9 2 2z",
    alertTriangle: "M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0zM12 9v4M12 17h.01",
    users: "M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 7a4 4 0 100 8 4 4 0 000-8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75",
    calendar: "M3 4h18v18H3zM16 2v4M8 2v4M3 10h18",
    certificate: "M3 3h18v13H3zM8 21l4-4 4 4M12 17v-4",
    receipt: "M9 5H7a2 2 0 00-2 2v14l3-2 2 2 2-2 2 2 2-2 3 2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2",
    report: "M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zM14 2v6h6M8 13h8M8 17h5",
    image: "M3 3h18v18H3zM3 9l5-5 5 5 4-4 4 4M3 15l5-2 3 3 4-4 5 3",
    palette: "M12 21a9 9 0 110-18 9 9 0 010 18zM8 12h.01M12 8h.01M16 12h.01M12 16h.01",
    language: "M5 7h14M5 12h14M5 17h14",
    eye: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8zM12 9a3 3 0 100 6 3 3 0 000-6z",
    eyeOff: "M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24M1 1l22 22",
    shield: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
    moon: "M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z",
    sun: "M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42M12 5a7 7 0 100 14A7 7 0 0012 5z",
    trash: "M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6",
    refresh: "M23 4v6h-6M1 20v-6h6M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15",
    printer2: "M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2M6 14h12v7H6v-7z",
    photo: "M15 8h.01M3 6a3 3 0 013-3h12a3 3 0 013 3v12a3 3 0 01-3 3H6a3 3 0 01-3-3V6zM3 16l5-5 4 4 3-3 4 4",
  };
  const d = paths[name] || paths.file;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={style}
    >
      <path d={d} />
    </svg>
  );
};

// ─── Data ────────────────────────────────────────────────────────────────────
const INBOX_DATA = [
  { from: "DEO Office, Bankura", sub: "Staff Deputation Order — Urgent", preview: "You are requested to relieve Smt. Priya Das for deputation to DEO Office w.e.f June 1st...", date: "Today, 10:14am", badge: "urgent", unread: true, initials: "DE" },
  { from: "Block Office", sub: "Mid-Day Meal Report Request", preview: "Kindly submit the monthly MDM report for April 2025 within 3 working days...", date: "Yesterday", badge: "pending", unread: true, initials: "BO" },
  { from: "DPISG, WB", sub: "Annual School Return 2024-25", preview: "All schools are directed to submit the Annual School Return on the e-Vidyalaya portal...", date: "May 20", badge: "pending", unread: false, initials: "DP" },
  { from: "Parent Committee", sub: "Meeting Schedule Confirmation", preview: "This is to confirm that the Parent-Teacher Meeting is scheduled for May 30, 2025...", date: "May 18", badge: "draft", unread: false, initials: "PC" },
  { from: "District Inspector", sub: "School Inspection Notice", preview: "Notice is hereby given that a routine school inspection will be conducted on June 5, 2025...", date: "May 15", badge: "sent", unread: false, initials: "DI" },
];

const SENT_DATA = [
  { to: "DEO Office, Bankura", sub: "Request for Additional Teaching Staff", date: "May 22, 2025", ref: "RHS/2025/047", badge: "sent" },
  { to: "Block Education Officer", sub: "Submission of Monthly Attendance Report", date: "May 20, 2025", ref: "RHS/2025/046", badge: "sent" },
  { to: "Midnapore District Office", sub: "Annual Budget Proposal 2025-26", date: "May 15, 2025", ref: "RHS/2025/045", badge: "sent" },
  { to: "Parent-Teacher Committee", sub: "Notice for Annual Prize Distribution", date: "May 10, 2025", ref: "RHS/2025/044", badge: "draft" },
];

const DISPATCH_DATA = [
  { sl: "001", sub: "Staff Deputation Reply", to: "DEO Bankura", date: "22/05/25", status: "sent" },
  { sl: "002", sub: "MDM April Report", to: "Block Office", date: "20/05/25", status: "sent" },
  { sl: "003", sub: "Budget Proposal", to: "District Office", date: "15/05/25", status: "pending" },
  { sl: "004", sub: "Inspection Reply", to: "DI Office", date: "12/05/25", status: "sent" },
  { sl: "005", sub: "SC/ST Report", to: "DEO Office", date: "08/05/25", status: "pending" },
];

const ARCHIVE_DATA = [
  { ref: "RHS/2025/047", sub: "Request for Additional Teaching Staff", from: "RHS School → DEO Office", date: "22/05/25", badge: "sent" },
  { ref: "RHS/2025/031", sub: "Annual School Return 2024-25", from: "DPISG → RHS School", date: "20/05/25", badge: "pending" },
  { ref: "RHS/2024/189", sub: "Mid-Day Meal Annual Report", from: "RHS School → Block Office", date: "15/11/24", badge: "sent" },
  { ref: "RHS/2024/102", sub: "Staff Transfer Order", from: "DEO Bankura → RHS School", date: "04/07/24", badge: "urgent" },
];

const TEMPLATES = [
  { icon: "fileText", name: "Leave Application", desc: "Staff leave request format" },
  { icon: "certificate", name: "No Objection Certificate", desc: "NOC for staff/students" },
  { icon: "report", name: "Annual Return", desc: "Annual school return format" },
  { icon: "users", name: "Meeting Notice", desc: "Committee meeting notice" },
  { icon: "receipt", name: "Expenditure Report", desc: "Monthly expenditure statement" },
  { icon: "file", name: "Transfer Certificate", desc: "Student TC format" },
  { icon: "school", name: "Admission Letter", desc: "New student admission" },
  { icon: "mail", name: "DEO Communication", desc: "Letter to District Education Officer" },
  { icon: "alertTriangle", name: "Complaint Letter", desc: "Formal complaint format" },
];

const REPORTS = [
  { icon: "chart", name: "Monthly Dispatch Report", desc: "Letters dispatched per month" },
  { icon: "users", name: "Staff Correspondence", desc: "Staff-wise letter tracking" },
  { icon: "calendar", name: "Annual Summary", desc: "Year-end letter statistics" },
  { icon: "alertTriangle", name: "Pending Letters", desc: "Overdue and pending items" },
  { icon: "download", name: "Export Archive", desc: "Download full letter archive" },
  { icon: "analytics", name: "DEO Reports", desc: "Letters to/from DEO office" },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────
const Badge = ({ type }) => {
  const styles = {
    pending: { background: "#fef3c7", color: "#92400e" },
    sent: { background: "#d1fae5", color: "#065f46" },
    draft: { background: "#f3f4f6", color: "#6b7280" },
    urgent: { background: "#fee2e2", color: "#991b1b" },
  };
  const s = styles[type] || styles.draft;
  return (
    <span style={{ ...s, padding: "2px 8px", borderRadius: 10, fontSize: 9, fontWeight: 500, whiteSpace: "nowrap" }}>
      {type}
    </span>
  );
};

// ─── Tab Views ────────────────────────────────────────────────────────────────
function Dashboard({ setTab }) {
  const stats = [
    { label: "Total Letters", value: "1,284", sub: "+12 this month", trend: "up", icon: "trendingUp" },
    { label: "Pending", value: "18", sub: "3 urgent", trend: "down", icon: "alertCircle" },
    { label: "Dispatched Today", value: "42", sub: "All delivered", trend: "up", icon: "check" },
    { label: "Archived", value: "896", sub: "Total records", trend: "neutral", icon: "file" },
  ];
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginBottom: 16 }}>
        {stats.map((s, i) => (
          <div key={i} style={{ background: "#f8fafc", borderRadius: 8, padding: "12px 14px", border: "0.5px solid #e2e8f0" }}>
            <div style={{ fontSize: 10, color: "#64748b" }}>{s.label}</div>
            <div style={{ fontSize: 22, fontWeight: 500, color: "#0f172a", margin: "4px 0 3px" }}>{s.value}</div>
            <div style={{ fontSize: 9, color: s.trend === "up" ? "#16a34a" : s.trend === "down" ? "#dc2626" : "#94a3b8", display: "flex", alignItems: "center", gap: 3 }}>
              <Icon name={s.icon} size={10} /> {s.sub}
            </div>
          </div>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 500, color: "#64748b", marginBottom: 8 }}>Recent Inbox</div>
          {INBOX_DATA.slice(0, 4).map((l, i) => (
            <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 8, padding: "8px 0", borderBottom: i < 3 ? "0.5px solid #f1f5f9" : "none" }}>
              <div style={{ width: 28, height: 28, borderRadius: 6, background: "#eff6ff", display: "flex", alignItems: "center", justifyContent: "center", color: "#1d4ed8", flexShrink: 0 }}>
                <Icon name="mail" size={13} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 11, fontWeight: 500, color: "#0f172a", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{l.sub}</div>
                <div style={{ fontSize: 9, color: "#94a3b8", marginTop: 2 }}>{l.from} · {l.date}</div>
              </div>
              <Badge type={l.badge} />
            </div>
          ))}
        </div>
        <div>
          <div style={{ fontSize: 11, fontWeight: 500, color: "#64748b", marginBottom: 8 }}>Quick Actions</div>
          {[
            { icon: "edit", label: "New Letter Draft", tab: "Generate Draft" },
            { icon: "robot", label: "AI Draft Assistant", tab: "AI Assistant" },
            { icon: "list", label: "Dispatch Register", tab: "Dispatch Register" },
            { icon: "search", label: "Search Archive", tab: "Search Archive" },
          ].map((a, i) => (
            <button key={i} onClick={() => setTab(a.tab)} style={{ width: "100%", display: "flex", alignItems: "center", gap: 8, padding: "8px 10px", marginBottom: 6, borderRadius: 6, border: "0.5px solid #e2e8f0", background: "#f8fafc", cursor: "pointer", fontSize: 11, color: "#334155", transition: "all .2s" }}>
              <Icon name={a.icon} size={14} /> {a.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function AIAssistant({ setTab }) {
  const [prompt, setPrompt] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    if (!prompt.trim()) { alert("Please enter a prompt first."); return; }
    if (loading) return;
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: "You are an expert school administration officer in India. Write formal official letters in proper format for Indian government schools. Include: Date, To/From, Subject, salutation, body paragraphs, closing, and signature block. Keep the tone formal and professional.",
          messages: [{ role: "user", content: prompt }],
        }),
      });
      const data = await res.json();
      const text = data.content?.find((b) => b.type === "text")?.text || "Could not generate draft.";
      setOutput(text);
    } catch {
      setOutput("Error connecting to AI. Please try again.");
    }
    setLoading(false);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <div>
        <label style={{ fontSize: 10, color: "#64748b", display: "block", marginBottom: 4 }}>Describe what you need — AI will write the official letter</label>
        <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} rows={5} placeholder="e.g. Write a formal letter to the Block Education Officer requesting additional teaching staff for Class 9 and 10 due to increased enrollment..." style={{ width: "100%", border: "0.5px solid #e2e8f0", borderRadius: 8, padding: "10px 12px", fontSize: 11, fontFamily: "inherit", color: "#0f172a", background: "#f8fafc", resize: "none", outline: "none" }} />
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <button onClick={generate} style={{ display: "flex", alignItems: "center", gap: 6, padding: "7px 14px", borderRadius: 6, background: "#0f2a5e", color: "#fff", border: "none", cursor: "pointer", fontSize: 11 }}>
          <Icon name="robot" size={13} /> {loading ? "Generating..." : "Generate with AI"}
        </button>
        <button onClick={() => { setPrompt(""); setOutput(""); }} style={{ display: "flex", alignItems: "center", gap: 6, padding: "7px 14px", borderRadius: 6, border: "0.5px solid #e2e8f0", background: "#f8fafc", cursor: "pointer", fontSize: 11, color: "#334155" }}>
          <Icon name="x" size={13} /> Clear
        </button>
      </div>
      {(loading || output) && (
        <div>
          <div style={{ fontSize: 10, color: "#64748b", marginBottom: 4 }}>Generated draft</div>
          <div style={{ background: "#f8fafc", border: "0.5px solid #e2e8f0", borderRadius: 8, padding: 12, fontSize: 11, color: "#0f172a", lineHeight: 1.7, minHeight: 60, whiteSpace: "pre-wrap" }}>
            {loading ? <span style={{ color: "#94a3b8" }}>Writing your letter...</span> : output}
          </div>
          {output && (
            <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
              <button onClick={() => navigator.clipboard.writeText(output)} style={{ display: "flex", alignItems: "center", gap: 6, padding: "7px 14px", borderRadius: 6, border: "0.5px solid #e2e8f0", background: "#f8fafc", cursor: "pointer", fontSize: 11, color: "#334155" }}>
                <Icon name="copy" size={13} /> Copy
              </button>
              <button onClick={() => setTab("Generate Draft")} style={{ display: "flex", alignItems: "center", gap: 6, padding: "7px 14px", borderRadius: 6, border: "0.5px solid #e2e8f0", background: "#f8fafc", cursor: "pointer", fontSize: 11, color: "#334155" }}>
                <Icon name="edit" size={13} /> Edit in Draft
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function GenerateDraft() {
  const [text, setText] = useState("");
  const [files, setFiles] = useState([]);
  const handleFiles = (e) => setFiles(Array.from(e.target.files || []));
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
      <div>
        <label style={{ fontSize: 10, color: "#64748b", display: "block", marginBottom: 4 }}>Compose official letter</label>
        <textarea value={text} onChange={(e) => setText(e.target.value)} rows={13} placeholder={"Write your official letter here...\n\nDate: ___________\n\nTo,\nThe Block Education Officer\n..."} style={{ width: "100%", border: "0.5px solid #e2e8f0", borderRadius: 8, padding: "10px 12px", fontSize: 11, fontFamily: "inherit", color: "#0f172a", background: "#f8fafc", resize: "none", outline: "none" }} />
        <div style={{ display: "flex", gap: 8, marginTop: 8, flexWrap: "wrap" }}>
          <button onClick={() => alert("Draft saved!")} style={{ display: "flex", alignItems: "center", gap: 6, padding: "7px 14px", borderRadius: 6, background: "#0f2a5e", color: "#fff", border: "none", cursor: "pointer", fontSize: 11 }}><Icon name="save" size={13} /> Save Draft</button>
          <button onClick={() => window.print()} style={{ display: "flex", alignItems: "center", gap: 6, padding: "7px 14px", borderRadius: 6, border: "0.5px solid #e2e8f0", background: "#f8fafc", cursor: "pointer", fontSize: 11, color: "#334155" }}><Icon name="printer" size={13} /> Print</button>
          <button onClick={() => setText("")} style={{ display: "flex", alignItems: "center", gap: 6, padding: "7px 14px", borderRadius: 6, border: "0.5px solid #e2e8f0", background: "#f8fafc", cursor: "pointer", fontSize: 11, color: "#334155" }}><Icon name="x" size={13} /> Clear</button>
        </div>
      </div>
      <div>
        <label style={{ fontSize: 10, color: "#64748b", display: "block", marginBottom: 4 }}>Attach files</label>
        <label style={{ border: "1.5px dashed #cbd5e1", borderRadius: 12, padding: 24, display: "flex", flexDirection: "column", alignItems: "center", gap: 6, cursor: "pointer", background: "#f8fafc" }}>
          <Icon name="upload" size={24} style={{ color: "#94a3b8" }} />
          <span style={{ fontSize: 11, color: "#64748b" }}>Upload PDF / Images / Scan</span>
          <span style={{ fontSize: 9, color: "#94a3b8" }}>Click or drag & drop</span>
          <input type="file" multiple onChange={handleFiles} style={{ display: "none" }} />
        </label>
        {files.length > 0 && (
          <div style={{ marginTop: 8, display: "flex", flexDirection: "column", gap: 4 }}>
            {files.map((f, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 6, padding: "5px 8px", background: "#f8fafc", borderRadius: 6, border: "0.5px solid #e2e8f0" }}>
                <Icon name="file" size={13} style={{ color: "#94a3b8" }} />
                <span style={{ fontSize: 10, flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{f.name}</span>
                <span style={{ fontSize: 9, color: "#94a3b8" }}>{(f.size / 1024).toFixed(0)}KB</span>
              </div>
            ))}
          </div>
        )}
        <div style={{ marginTop: 12 }}>
          <div style={{ fontSize: 10, color: "#64748b", marginBottom: 6 }}>Letter details</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
            <div><label style={{ fontSize: 9, color: "#94a3b8" }}>Reference No.</label><input type="text" placeholder="RHS/2025/001" style={{ width: "100%", marginTop: 3, height: 28, border: "0.5px solid #e2e8f0", borderRadius: 6, padding: "0 8px", fontSize: 10, background: "#f8fafc", color: "#0f172a", outline: "none" }} /></div>
            <div><label style={{ fontSize: 9, color: "#94a3b8" }}>Date</label><input type="date" style={{ width: "100%", marginTop: 3, height: 28, border: "0.5px solid #e2e8f0", borderRadius: 6, padding: "0 8px", fontSize: 10, background: "#f8fafc", color: "#0f172a", outline: "none" }} /></div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Templates({ setTab }) {
  const load = (name) => {
    setTab("Generate Draft");
  };
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10 }}>
      {TEMPLATES.map((t, i) => (
        <div key={i} onClick={() => load(t.name)} style={{ border: "0.5px solid #e2e8f0", borderRadius: 8, padding: 12, cursor: "pointer", background: "#f8fafc", transition: "all .2s" }}>
          <Icon name={t.icon} size={20} style={{ color: "#64748b", marginBottom: 6 }} />
          <div style={{ fontSize: 11, fontWeight: 500, color: "#0f172a" }}>{t.name}</div>
          <div style={{ fontSize: 9, color: "#94a3b8", marginTop: 2 }}>{t.desc}</div>
        </div>
      ))}
    </div>
  );
}

function Inbox() {
  return (
    <div>
      {INBOX_DATA.map((l, i) => (
        <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, padding: "10px 0", borderBottom: i < INBOX_DATA.length - 1 ? "0.5px solid #f1f5f9" : "none" }}>
          <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#eff6ff", color: "#1d4ed8", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 500, flexShrink: 0 }}>{l.initials}</div>
          {l.unread && <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#0f2a5e", flexShrink: 0, marginTop: 4 }} />}
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
              <div style={{ fontSize: 11, fontWeight: l.unread ? 500 : 400, color: "#0f172a" }}>{l.sub}</div>
              <span style={{ fontSize: 9, color: "#94a3b8", whiteSpace: "nowrap" }}>{l.date}</span>
            </div>
            <div style={{ fontSize: 10, color: "#64748b", marginTop: 1 }}>{l.from}</div>
            <div style={{ fontSize: 10, color: "#94a3b8", marginTop: 2, overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis", maxWidth: 400 }}>{l.preview}</div>
          </div>
          <Badge type={l.badge} />
        </div>
      ))}
    </div>
  );
}

function SentLetters() {
  return (
    <div>
      {SENT_DATA.map((l, i) => (
        <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 8, padding: "8px 0", borderBottom: i < SENT_DATA.length - 1 ? "0.5px solid #f1f5f9" : "none" }}>
          <div style={{ width: 28, height: 28, borderRadius: 6, background: "#f0fdf4", display: "flex", alignItems: "center", justifyContent: "center", color: "#16a34a", flexShrink: 0 }}>
            <Icon name="send" size={13} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 11, fontWeight: 500, color: "#0f172a" }}>{l.sub}</div>
            <div style={{ fontSize: 9, color: "#94a3b8", marginTop: 2 }}>To: {l.to} · Ref: {l.ref} · {l.date}</div>
          </div>
          <Badge type={l.badge} />
        </div>
      ))}
    </div>
  );
}

function DispatchRegister() {
  const [rows, setRows] = useState(DISPATCH_DATA);
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "50px 1fr 100px 80px 70px", gap: 8, padding: "6px 0", borderBottom: "0.5px solid #e2e8f0", fontSize: 9, fontWeight: 500, color: "#64748b" }}>
        <span>Sl.</span><span>Subject</span><span>To</span><span>Date</span><span>Status</span>
      </div>
      {rows.map((r, i) => (
        <div key={i} style={{ display: "grid", gridTemplateColumns: "50px 1fr 100px 80px 70px", gap: 8, padding: "8px 0", borderBottom: i < rows.length - 1 ? "0.5px solid #f1f5f9" : "none", fontSize: 10, alignItems: "center" }}>
          <span style={{ color: "#94a3b8" }}>{r.sl}</span>
          <span style={{ color: "#0f172a" }}>{r.sub}</span>
          <span style={{ color: "#64748b" }}>{r.to}</span>
          <span style={{ color: "#64748b" }}>{r.date}</span>
          <Badge type={r.status === "sent" ? "sent" : "pending"} />
        </div>
      ))}
      <div style={{ marginTop: 10 }}>
        <button onClick={() => alert("New entry form coming soon!")} style={{ display: "flex", alignItems: "center", gap: 6, padding: "7px 14px", borderRadius: 6, background: "#0f2a5e", color: "#fff", border: "none", cursor: "pointer", fontSize: 11 }}>
          <Icon name="plus" size={13} /> Add Entry
        </button>
      </div>
    </div>
  );
}

function SearchArchive() {
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const filters = ["All", "Inbox", "Sent", "Drafts", "Urgent", "2025", "2024"];
  return (
    <div>
      <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
        <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by subject, ref number, date..." style={{ flex: 1, height: 32, border: "0.5px solid #e2e8f0", borderRadius: 6, padding: "0 12px", fontSize: 11, background: "#f8fafc", color: "#0f172a", outline: "none" }} />
        <button style={{ display: "flex", alignItems: "center", gap: 6, padding: "0 14px", borderRadius: 6, background: "#0f2a5e", color: "#fff", border: "none", cursor: "pointer", fontSize: 11 }}>
          <Icon name="search" size={13} /> Search
        </button>
      </div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
        {filters.map((f) => (
          <button key={f} onClick={() => setActiveFilter(f)} style={{ padding: "4px 10px", borderRadius: 12, fontSize: 10, border: "0.5px solid #e2e8f0", background: activeFilter === f ? "#0f2a5e" : "#f8fafc", color: activeFilter === f ? "#fff" : "#64748b", cursor: "pointer" }}>{f}</button>
        ))}
      </div>
      <div style={{ fontSize: 10, color: "#94a3b8", marginBottom: 8 }}>Showing {ARCHIVE_DATA.length} of 1,284 letters</div>
      {ARCHIVE_DATA.map((l, i) => (
        <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 8, padding: "8px 0", borderBottom: i < ARCHIVE_DATA.length - 1 ? "0.5px solid #f1f5f9" : "none" }}>
          <div style={{ width: 28, height: 28, borderRadius: 6, background: "#f8fafc", border: "0.5px solid #e2e8f0", display: "flex", alignItems: "center", justifyContent: "center", color: "#94a3b8", flexShrink: 0 }}>
            <Icon name="fileText" size={13} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 11, fontWeight: 500, color: "#0f172a" }}>{l.sub}</div>
            <div style={{ fontSize: 9, color: "#94a3b8", marginTop: 2 }}>{l.from} · Ref: {l.ref} · {l.date}</div>
          </div>
          <Badge type={l.badge} />
        </div>
      ))}
    </div>
  );
}

function Reports() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
      {REPORTS.map((r, i) => (
        <div key={i} onClick={() => alert(`Generating ${r.name}...`)} style={{ border: "0.5px solid #e2e8f0", borderRadius: 8, padding: 12, cursor: "pointer", transition: "all .2s" }}>
          <Icon name={r.icon} size={20} style={{ color: "#0f2a5e", marginBottom: 6 }} />
          <div style={{ fontSize: 11, fontWeight: 500, color: "#0f172a" }}>{r.name}</div>
          <div style={{ fontSize: 9, color: "#94a3b8", marginTop: 2 }}>{r.desc}</div>
        </div>
      ))}
    </div>
  );
}

function SchoolProfile() {
  const fields = [
    { l: "Full Name", v: "Dasarath Bagdi" }, { l: "Designation", v: "Head of Institution" },
    { l: "School Name", v: "RHS School" }, { l: "UDISE Code", v: "19XXXXXXXXXX" },
    { l: "District", v: "Bankura" }, { l: "Block", v: "Bishnupur" },
    { l: "Mobile", v: "+91 98XXX XXXXX" }, { l: "Email", v: "hoi.rhs@wb.gov.in" },
  ];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "180px 1fr", gap: 14 }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, background: "#f8fafc", borderRadius: 12, border: "0.5px solid #e2e8f0", padding: 20 }}>
        <div style={{ width: 60, height: 60, borderRadius: "50%", background: "#0f2a5e", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, fontWeight: 500 }}>DB</div>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 13, fontWeight: 500, color: "#0f172a" }}>Dasarath Bagdi</div>
          <div style={{ fontSize: 10, color: "#64748b", marginTop: 3 }}>Head of Institution</div>
        </div>
        <button style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 6, padding: "7px 0", borderRadius: 6, border: "0.5px solid #e2e8f0", background: "#fff", cursor: "pointer", fontSize: 10, color: "#334155" }}>
          <Icon name="upload" size={12} /> Change Photo
        </button>
      </div>
      <div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          {fields.map((f, i) => (
            <div key={i}>
              <div style={{ fontSize: 10, color: "#94a3b8", marginBottom: 3 }}>{f.l}</div>
              <div style={{ fontSize: 12, color: "#0f172a", background: "#f8fafc", padding: "7px 10px", borderRadius: 6, border: "0.5px solid #e2e8f0" }}>{f.v}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 12 }}>
          <button onClick={() => alert("Changes saved!")} style={{ display: "flex", alignItems: "center", gap: 6, padding: "7px 14px", borderRadius: 6, background: "#0f2a5e", color: "#fff", border: "none", cursor: "pointer", fontSize: 11 }}>
            <Icon name="save" size={13} /> Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}

function Settings({ showLogout }) {
  const [toggles, setToggles] = useState({
    notifications: true, emailAlerts: false, autoSave: true,
    darkMode: false, smsAlerts: false, weeklyReport: true,
    printPreview: true, twoFactor: false, backupAuto: true,
  });
  const [logoPreview, setLogoPreview] = useState(null);
  const [language, setLanguage] = useState("English");
  const [pwForm, setPwForm] = useState({ show: false, current: "", newPw: "", confirm: "" });
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [accentColor, setAccentColor] = useState("#0f2a5e");

  const handleLogo = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setLogoPreview(ev.target.result);
    reader.readAsDataURL(file);
  };

  const ToggleRow = ({ tkey, label, desc }) => (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "9px 12px", background: "#f8fafc", borderRadius: 8, border: "0.5px solid #e2e8f0", marginBottom: 5 }}>
      <div>
        <div style={{ fontSize: 11, color: "#0f172a" }}>{label}</div>
        <div style={{ fontSize: 9, color: "#94a3b8", marginTop: 1 }}>{desc}</div>
      </div>
      <div onClick={() => setToggles((p) => ({ ...p, [tkey]: !p[tkey] }))} style={{ width: 32, height: 18, borderRadius: 9, background: toggles[tkey] ? accentColor : "#cbd5e1", position: "relative", cursor: "pointer", transition: "background .2s", flexShrink: 0 }}>
        <div style={{ position: "absolute", width: 12, height: 12, borderRadius: "50%", background: "#fff", top: 3, left: toggles[tkey] ? 17 : 3, transition: "left .2s" }} />
      </div>
    </div>
  );

  const SectionTitle = ({ label }) => (
    <div style={{ fontSize: 10, fontWeight: 500, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8, marginTop: 16 }}>{label}</div>
  );

  return (
    <div>
      {/* ── School Logo Upload ── */}
      <SectionTitle label="School Logo" />
      <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 14px", background: "#f8fafc", borderRadius: 8, border: "0.5px solid #e2e8f0", marginBottom: 5 }}>
        <div style={{ width: 56, height: 56, borderRadius: 10, border: "0.5px solid #e2e8f0", background: "#fff", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          {logoPreview
            ? <img src={logoPreview} alt="School logo" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
            : <Icon name="photo" size={22} style={{ color: "#cbd5e1" }} />}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, color: "#0f172a", fontWeight: 500 }}>School Logo</div>
          <div style={{ fontSize: 9, color: "#94a3b8", marginTop: 2 }}>PNG, JPG — appears on letterheads and reports. Recommended: 200×200px</div>
          <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
            <label style={{ display: "flex", alignItems: "center", gap: 5, padding: "5px 10px", borderRadius: 6, border: "0.5px solid #e2e8f0", background: "#fff", cursor: "pointer", fontSize: 10, color: "#334155" }}>
              <Icon name="upload" size={12} /> Upload Logo
              <input type="file" accept="image/*" onChange={handleLogo} style={{ display: "none" }} />
            </label>
            {logoPreview && (
              <button onClick={() => setLogoPreview(null)} style={{ display: "flex", alignItems: "center", gap: 5, padding: "5px 10px", borderRadius: 6, border: "0.5px solid #fee2e2", background: "#fef2f2", cursor: "pointer", fontSize: 10, color: "#dc2626" }}>
                <Icon name="trash" size={12} /> Remove
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ── Appearance ── */}
      <SectionTitle label="Appearance" />
      <div style={{ padding: "10px 12px", background: "#f8fafc", borderRadius: 8, border: "0.5px solid #e2e8f0", marginBottom: 5 }}>
        <div style={{ fontSize: 11, color: "#0f172a", marginBottom: 8 }}>Theme Color</div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {["#0f2a5e","#1e3a5f","#0f5132","#6b21a8","#9a3412","#0c4a6e","#1e293b"].map((c) => (
            <div key={c} onClick={() => setAccentColor(c)} style={{ width: 24, height: 24, borderRadius: "50%", background: c, cursor: "pointer", border: accentColor === c ? "2px solid #0f172a" : "2px solid transparent", boxSizing: "border-box" }} />
          ))}
        </div>
      </div>
      <ToggleRow tkey="darkMode" label="Dark Mode" desc="Switch to dark interface theme" />

      {/* ── Language ── */}
      <SectionTitle label="Language & Region" />
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "9px 12px", background: "#f8fafc", borderRadius: 8, border: "0.5px solid #e2e8f0", marginBottom: 5 }}>
        <div>
          <div style={{ fontSize: 11, color: "#0f172a" }}>Interface Language</div>
          <div style={{ fontSize: 9, color: "#94a3b8", marginTop: 1 }}>Language for menus and labels</div>
        </div>
        <select value={language} onChange={(e) => setLanguage(e.target.value)} style={{ height: 28, border: "0.5px solid #e2e8f0", borderRadius: 6, padding: "0 8px", fontSize: 10, background: "#fff", color: "#0f172a", cursor: "pointer", outline: "none" }}>
          <option>English</option>
          <option>বাংলা (Bengali)</option>
          <option>Hindi</option>
        </select>
      </div>

      {/* ── Notifications ── */}
      <SectionTitle label="Notifications" />
      <ToggleRow tkey="notifications" label="Push Notifications" desc="Receive alerts for new letters" />
      <ToggleRow tkey="emailAlerts" label="Email Alerts" desc="Get email for urgent letters" />
      <ToggleRow tkey="smsAlerts" label="SMS Alerts" desc="Receive SMS for high-priority items" />
      <ToggleRow tkey="weeklyReport" label="Weekly Summary" desc="Receive weekly dispatch summary every Monday" />

      {/* ── Documents ── */}
      <SectionTitle label="Documents" />
      <ToggleRow tkey="autoSave" label="Auto-save Drafts" desc="Save drafts automatically every 2 minutes" />
      <ToggleRow tkey="printPreview" label="Print Preview" desc="Show preview before printing letters" />
      <ToggleRow tkey="backupAuto" label="Auto Backup" desc="Backup letters to local storage daily" />

      {/* ── Security ── */}
      <SectionTitle label="Security" />
      <ToggleRow tkey="twoFactor" label="Two-Factor Authentication" desc="Extra security on every login" />

      {/* Change Password */}
      <div style={{ background: "#f8fafc", borderRadius: 8, border: "0.5px solid #e2e8f0", marginBottom: 5, overflow: "hidden" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "9px 12px", cursor: "pointer" }} onClick={() => setPwForm((p) => ({ ...p, show: !p.show }))}>
          <div>
            <div style={{ fontSize: 11, color: "#0f172a" }}>Change Password</div>
            <div style={{ fontSize: 9, color: "#94a3b8", marginTop: 1 }}>Update your login password</div>
          </div>
          <Icon name="lock" size={14} style={{ color: "#64748b" }} />
        </div>
        {pwForm.show && (
          <div style={{ padding: "0 12px 12px", borderTop: "0.5px solid #e2e8f0", display: "flex", flexDirection: "column", gap: 6 }}>
            {[
              { label: "Current Password", key: "current", show: showCurrent, toggle: () => setShowCurrent(p => !p) },
              { label: "New Password", key: "newPw", show: showNew, toggle: () => setShowNew(p => !p) },
              { label: "Confirm New Password", key: "confirm", show: showNew, toggle: null },
            ].map((f) => (
              <div key={f.key} style={{ marginTop: 6 }}>
                <div style={{ fontSize: 9, color: "#94a3b8", marginBottom: 3 }}>{f.label}</div>
                <div style={{ position: "relative" }}>
                  <input type={f.show ? "text" : "password"} value={pwForm[f.key]} onChange={(e) => setPwForm((p) => ({ ...p, [f.key]: e.target.value }))} style={{ width: "100%", height: 30, border: "0.5px solid #e2e8f0", borderRadius: 6, padding: "0 32px 0 10px", fontSize: 11, background: "#fff", color: "#0f172a", outline: "none", boxSizing: "border-box" }} />
                  {f.toggle && <span onClick={f.toggle} style={{ position: "absolute", right: 8, top: "50%", transform: "translateY(-50%)", cursor: "pointer", color: "#94a3b8" }}><Icon name={f.show ? "eyeOff" : "eye"} size={13} /></span>}
                </div>
              </div>
            ))}
            <button onClick={() => { alert("Password updated!"); setPwForm({ show: false, current: "", newPw: "", confirm: "" }); }} style={{ marginTop: 4, display: "flex", alignItems: "center", gap: 6, padding: "6px 14px", borderRadius: 6, background: accentColor, color: "#fff", border: "none", cursor: "pointer", fontSize: 10, width: "fit-content" }}>
              <Icon name="save" size={12} /> Update Password
            </button>
          </div>
        )}
      </div>

      {/* ── Account Actions ── */}
      <SectionTitle label="Account" />
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <button onClick={() => alert("Data exported!")} style={{ display: "flex", alignItems: "center", gap: 6, padding: "7px 14px", borderRadius: 6, border: "0.5px solid #e2e8f0", background: "#f8fafc", cursor: "pointer", fontSize: 11, color: "#334155" }}><Icon name="download" size={13} /> Export Data</button>
        <button onClick={() => alert("Cache cleared!")} style={{ display: "flex", alignItems: "center", gap: 6, padding: "7px 14px", borderRadius: 6, border: "0.5px solid #e2e8f0", background: "#f8fafc", cursor: "pointer", fontSize: 11, color: "#334155" }}><Icon name="refresh" size={13} /> Clear Cache</button>
        <button onClick={() => { if (window.confirm("Clear all local data? This cannot be undone.")) alert("Data cleared."); }} style={{ display: "flex", alignItems: "center", gap: 6, padding: "7px 14px", borderRadius: 6, border: "0.5px solid #fde68a", background: "#fffbeb", cursor: "pointer", fontSize: 11, color: "#92400e" }}><Icon name="trash" size={13} /> Clear All Data</button>
        <button onClick={showLogout} style={{ display: "flex", alignItems: "center", gap: 6, padding: "7px 14px", borderRadius: 6, border: "0.5px solid #fee2e2", background: "#fef2f2", cursor: "pointer", fontSize: 11, color: "#dc2626" }}><Icon name="logout" size={13} /> Logout</button>
      </div>
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function RHSSmartEOffice() {
  const [collapsed, setCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [logoutModal, setLogoutModal] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const menuItems = [
    { name: "Dashboard",         icon: "home",     color: "#60a5fa" },
    { name: "Generate Draft",    icon: "edit",     color: "#34d399" },
    { name: "AI Assistant",      icon: "robot",    color: "#a78bfa" },
    { name: "Templates",         icon: "template", color: "#fbbf24" },
    { name: "Inbox",             icon: "inbox",    color: "#38bdf8" },
    { name: "Sent Letters",      icon: "send",     color: "#4ade80" },
    { name: "Dispatch Register", icon: "list",     color: "#fb923c" },
    { name: "Search Archive",    icon: "search",   color: "#e879f9" },
    { name: "Reports",           icon: "chart",    color: "#f87171" },
    { name: "School Profile",    icon: "school",   color: "#facc15" },
    { name: "Settings",          icon: "settings", color: "#94a3b8" },
    { name: "Logout",            icon: "logout",   danger: true },
  ];

  const handleTab = (name) => {
    if (name === "Logout") { setLogoutModal(true); return; }
    setActiveTab(name);
    setProfileOpen(false);
  };

  const renderContent = () => {
    switch (activeTab) {
      case "Dashboard": return <Dashboard setTab={handleTab} />;
      case "AI Assistant": return <AIAssistant setTab={handleTab} />;
      case "Generate Draft": return <GenerateDraft />;
      case "Templates": return <Templates setTab={handleTab} />;
      case "Inbox": return <Inbox />;
      case "Sent Letters": return <SentLetters />;
      case "Dispatch Register": return <DispatchRegister />;
      case "Search Archive": return <SearchArchive />;
      case "Reports": return <Reports />;
      case "School Profile": return <SchoolProfile />;
      case "Settings": return <Settings showLogout={() => setLogoutModal(true)} />;
      default: return <p style={{ fontSize: 12, color: "#94a3b8" }}>Coming soon...</p>;
    }
  };

  return (
    <div style={{ display: "flex", height: "100vh", background: "#f1f5f9", fontFamily: "system-ui, -apple-system, sans-serif", overflow: "hidden" }}>
      {/* Sidebar */}
      <aside style={{ width: collapsed ? 48 : 200, background: "#0f2a5e", color: "#fff", display: "flex", flexDirection: "column", transition: "width .25s", flexShrink: 0, overflow: "hidden" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 10px", borderBottom: "0.5px solid rgba(255,255,255,.1)", height: 52, gap: 6 }}>
          {!collapsed && (
            <div style={{ display: "flex", alignItems: "center", gap: 8, overflow: "hidden", flex: 1 }}>
              <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#fff", color: "#0f2a5e", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 600, flexShrink: 0 }}>R</div>
              <div style={{ fontSize: 12, fontWeight: 600, whiteSpace: "nowrap", letterSpacing: "0.01em" }}>RHS Smart E-Office</div>
            </div>
          )}
          <button onClick={() => setCollapsed(!collapsed)} style={{ width: 28, height: 28, borderRadius: 6, background: "rgba(255,255,255,.1)", border: "none", color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <Icon name="menu" size={14} />
          </button>
        </div>
        <nav style={{ flex: 1, padding: "8px 6px", overflowY: "auto", display: "flex", flexDirection: "column", gap: 2 }}>
          {menuItems.map((item) => (
            <button key={item.name} onClick={() => handleTab(item.name)} style={{ width: "100%", display: "flex", alignItems: "center", gap: 9, padding: "9px 10px", borderRadius: 6, border: activeTab === item.name ? "0.5px solid rgba(255,255,255,.2)" : "0.5px solid transparent", background: activeTab === item.name ? "rgba(255,255,255,.15)" : "transparent", color: item.danger ? "#fca5a5" : "rgba(255,255,255,.85)", cursor: "pointer", fontSize: 11, textAlign: "left", whiteSpace: "nowrap", transition: "all .2s" }}>
              <span style={{ flexShrink: 0, width: 18, display: "flex", justifyContent: "center", color: item.danger ? "#fca5a5" : (item.color || "rgba(255,255,255,.8)") }}>
                <Icon name={item.icon} size={15} />
              </span>
              {!collapsed && <span>{item.name}</span>}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", background: "#fff" }}>
        {/* Topbar */}
        <header style={{ height: 52, background: "#fff", borderBottom: "0.5px solid #e2e8f0", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 16px", flexShrink: 0 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "#0f172a", whiteSpace: "nowrap" }}>Welcome to RHS Smart E-Office</div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <input type="text" value={searchQuery} onChange={(e) => { setSearchQuery(e.target.value); if (e.target.value) setActiveTab("Search Archive"); }} placeholder="Search letters..." style={{ height: 30, width: 140, border: "0.5px solid #e2e8f0", borderRadius: 15, background: "#f8fafc", padding: "0 12px", fontSize: 10, color: "#0f172a", outline: "none" }} />
            <button style={{ width: 30, height: 30, borderRadius: 6, background: "#f8fafc", border: "0.5px solid #e2e8f0", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#64748b" }}>
              <Icon name="bell" size={14} />
            </button>
            <div style={{ position: "relative" }}>
              <button onClick={() => setProfileOpen(!profileOpen)} style={{ display: "flex", alignItems: "center", gap: 8, padding: "4px 10px 4px 4px", borderRadius: 8, border: "0.5px solid #e2e8f0", background: "#fff", cursor: "pointer" }}>
                <div style={{ width: 28, height: 28, borderRadius: "50%", background: "#0f2a5e", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, fontWeight: 500 }}>DB</div>
                <div style={{ textAlign: "left" }}>
                  <div style={{ fontSize: 10, fontWeight: 500, color: "#0f172a" }}>Dasarath Bagdi</div>
                  <div style={{ fontSize: 9, color: "#94a3b8" }}>Head of Institution</div>
                </div>
                <Icon name="chevronDown" size={12} style={{ color: "#94a3b8" }} />
              </button>
              {profileOpen && (
                <div style={{ position: "absolute", top: 38, right: 0, width: 140, background: "#fff", border: "0.5px solid #e2e8f0", borderRadius: 8, padding: 4, zIndex: 100, boxShadow: "0 4px 12px rgba(0,0,0,.08)" }}>
                  {[{ icon: "user", label: "Profile", tab: "School Profile" }, { icon: "settings", label: "Settings", tab: "Settings" }].map((item) => (
                    <button key={item.tab} onClick={() => { handleTab(item.tab); setProfileOpen(false); }} style={{ width: "100%", display: "flex", alignItems: "center", gap: 6, padding: "6px 8px", borderRadius: 6, border: "none", background: "none", cursor: "pointer", fontSize: 10, color: "#334155" }}>
                      <Icon name={item.icon} size={13} /> {item.label}
                    </button>
                  ))}
                  <button onClick={() => { setLogoutModal(true); setProfileOpen(false); }} style={{ width: "100%", display: "flex", alignItems: "center", gap: 6, padding: "6px 8px", borderRadius: 6, border: "none", background: "none", cursor: "pointer", fontSize: 10, color: "#dc2626" }}>
                    <Icon name="logout" size={13} /> Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Content */}
        <div style={{ flex: 1, overflowY: "auto", padding: 14, display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ background: "#0f2a5e", borderRadius: 12, padding: "14px 18px", color: "#fff" }}>
            <div style={{ fontSize: 14, fontWeight: 500 }}>Smart Digital Office for Modern Schools</div>
            <div style={{ fontSize: 10, color: "#93b4d4", marginTop: 4 }}>AI Powered School Administration System — manage letters, drafts & dispatch seamlessly</div>
          </div>
          <div style={{ background: "#fff", border: "0.5px solid #e2e8f0", borderRadius: 12, padding: 14 }}>
            <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 12, color: "#0f172a" }}>{activeTab}</div>
            {renderContent()}
          </div>
        </div>

        {/* Footer */}
        <footer style={{ height: 40, background: "#fff", borderTop: "0.5px solid #e2e8f0", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <div style={{ textAlign: "center" }}>
            <span style={{ fontSize: 10, color: "#64748b" }}>RHS Smart E-Office</span>
            <span style={{ fontSize: 9, color: "#94a3b8" }}> · Designed & Developed by TSM</span>
          </div>
        </footer>
      </div>

      {/* Logout Modal */}
      {logoutModal && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 200 }}>
          <div style={{ width: 320, background: "#fff", borderRadius: 12, border: "0.5px solid #e2e8f0", overflow: "hidden" }}>
            <div style={{ background: "#dc2626", padding: 20, textAlign: "center", color: "#fff" }}>
              <Icon name="logout" size={28} style={{ marginBottom: 4 }} />
              <div style={{ fontSize: 14, fontWeight: 500, marginTop: 4 }}>Confirm Logout</div>
            </div>
            <div style={{ padding: 12, display: "flex", gap: 8 }}>
              <button onClick={() => setLogoutModal(false)} style={{ flex: 1, height: 38, borderRadius: 6, border: "0.5px solid #e2e8f0", background: "#f8fafc", cursor: "pointer", fontSize: 11, color: "#334155" }}>Cancel</button>
              <button onClick={() => { setLogoutModal(false); setActiveTab("Dashboard"); }} style={{ flex: 1, height: 38, borderRadius: 6, border: "none", background: "#dc2626", color: "#fff", cursor: "pointer", fontSize: 11 }}>Logout</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
