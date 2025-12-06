import React, { useState, useRef, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [username, setUsername] = useState("");
  const [isSet, setIsSet] = useState(false);
  const chatEndRef = useRef(null);

  const handleSend = () => {
    if (input.trim() === "") return;
    const newMsg = { text: input, user: username, time: new Date().toLocaleTimeString() };
    setMessages([...messages, newMsg]);
    setInput("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSend();
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card shadow-lg" style={{ width: "400px", height: "500px" }}>
        <div className="card-header text-center bg-primary text-white">
          <h4>💬 Mini Chat</h4>
        </div>

        <div className="card-body d-flex flex-column">
          {!isSet ? (
            <div className="text-center my-auto">
              <h5>Enter your name</h5>
              <input
                type="text"
                className="form-control mt-3"
                placeholder="Your name..."
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
              <button
                className="btn btn-success mt-3"
                onClick={() => username && setIsSet(true)}
              >
                Start Chat
              </button>
            </div>
          ) : (
            <>
              <div className="flex-grow-1 overflow-auto mb-2" style={{ maxHeight: "370px" }}>
                {messages.map((msg, index) => (
                  <div
                    key={index}
                    className={`d-flex mb-2 ${msg.user === username ? "justify-content-end" : "justify-content-start"
                      }`}
                  >
                    <div
                      className={`p-2 rounded shadow-sm ${msg.user === username ? "bg-primary text-white" : "bg-light"
                        }`}
                      style={{ maxWidth: "75%" }}
                    >
                      <small className="fw-bold">{msg.user}</small>
                      <div>{msg.text}</div>
                      <small className="text-muted" style={{ fontSize: "10px" }}>
                        {msg.time}
                      </small>
                    </div>
                  </div>
                ))}
                <div ref={chatEndRef} />
              </div>

              <div className="input-group">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Type a message..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                />
                <button className="btn btn-primary" onClick={handleSend}>
                  Send
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
