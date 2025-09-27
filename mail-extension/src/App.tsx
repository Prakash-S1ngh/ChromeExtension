import { useState } from "react";

function App() {
  const [status, setStatus] = useState("No action yet");

  const markRead = () => {
    setStatus("Marked mails as read ✅");
    // TODO: call Gmail API
  };

  return (
    <div style={{ padding: "1rem", width: "250px" }}>
      <h3>Mail Productivity</h3>
      <button onClick={markRead}>Mark All as Read</button>
      <p>{status}</p>
    </div>
  );
}

export default App;