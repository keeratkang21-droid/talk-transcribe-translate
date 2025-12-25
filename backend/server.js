import { useState, useRef } from "react";

function App() {
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const recognitionRef = useRef(null);

  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech Recognition not supported in this browser");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onresult = (event) => {
      let finalTranscript = "";
      for (let i = 0; i < event.results.length; i++) {
        finalTranscript += event.results[i][0].transcript;
      }
      setTranscript(finalTranscript);
    };

    recognition.onerror = (event) => {
      console.error(event.error);
      alert("Speech recognition error");
    };

    recognition.start();
    recognitionRef.current = recognition;
    setListening(true);
  };

  const stopListening = () => {
    recognitionRef.current?.stop();
    setListening(false);
  };

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>AI Voice Note Summarizer</h1>

      {!listening ? (
        <button onClick={startListening}>Start Speaking</button>
      ) : (
        <button onClick={stopListening}>Stop</button>
      )}

      <div style={{ marginTop: "30px" }}>
        <h3>Live Transcription</h3>
        <p style={{ whiteSpace: "pre-wrap" }}>
          {transcript || "Speak to see text appear here..."}
        </p>
      </div>
    </div>
  );
}

export default App;
