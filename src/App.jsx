import { useState } from "react";
import "./App.css";

function App() {
  const [listening, setListening] = useState(false);
  const [text, setText] = useState("");
  const [language, setLanguage] = useState("en-IN");

  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech recognition works only on Chrome or Edge.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = language;
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onstart = () => {
      setListening(true);
      setText("");
    };

    recognition.onresult = (event) => {
      let liveText = "";
      for (let i = 0; i < event.results.length; i++) {
        liveText += event.results[i][0].transcript + " ";
      }
      setText(liveText);
    };

    recognition.onend = () => {
      setListening(false);
    };

    recognition.start();
  };

  return (
    <div className="screen">
      <div className="card">
        <h1 className="title">Talk & Translate</h1>

        <p className="subtitle">Live transcription & translation</p>

        <select
          className="language"
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        >
          <option value="en-IN">English</option>
          <option value="hi-IN">Hindi</option>
          <option value="es-ES">Spanish</option>
          <option value="fr-FR">French</option>
        </select>

        <div
          className={`mic ${listening ? "active" : ""}`}
          onClick={startListening}
        >
          🎙️
        </div>

        {listening && (
          <div className="wave">
            <span />
            <span />
            <span />
            <span />
          </div>
        )}

        <p className="hint">{listening ? "Listening…" : "Tap to speak"}</p>

        {text && (
          <div className="output">
            <h3>Live Transcription</h3>
            <p>{text}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
