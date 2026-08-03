import "./ChatApp.css";
import { useState } from "react";

function ChatApp() {

  const [userInput, setUserInput] = useState("");
  const [response, setResponse] = useState("");
  const [provider, setProvider] = useState("gemini");

  const sendMessage = () => {

    fetch("http://localhost:5000/chat", {
      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        message: userInput,
        provider: provider
      })
    })
      .then((res) => res.json())
      .then((data) => {
        setResponse(data.response);
      })
      .catch((error) => {
        console.error("Error:", error);
        setResponse("Error connecting to backend.");
      });
  };

  return (
    <div className="container">

      <h2>🤖 OpenAI Chatbot</h2>

      <select
        value={provider}
        onChange={(e) => setProvider(e.target.value)}
      >
        <option value="gemini">Gemini</option>
        <option value="openai">OpenAI</option>
        <option value="claude">Claude</option>
      </select>

      <input
        type="text"
        value={userInput}
        onChange={(e) => setUserInput(e.target.value)}
        placeholder="Type your message..."
      />

      <button onClick={sendMessage}>
        Send
      </button>

      {response && (
        <div className="chatbot">
          <strong>Chatbot:</strong> {response}
        </div>
      )}

    </div>
  );
}

export default ChatApp;