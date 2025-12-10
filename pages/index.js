import { useState } from "react";
import { startRecognition } from "../utils/speechRecognition";
import { speakText } from "../utils/aiHelpers";
import axios from "axios";

export default function Home() {
  const [transcript, setTranscript] = useState("");
  const [translated, setTranslated] = useState("");
  const [targetLang, setTargetLang] = useState("es");
  const [recognition, setRecognition] = useState(null);

  const handleStart = () => {
    const recog = startRecognition(text => setTranscript(text));
    setRecognition(recog);
  };

  const handleTranslate = async () => {
    if (!transcript) return;
    const res = await axios.post("/api/translate", { text: transcript, targetLang });
    setTranslated(res.data.translatedText);
  };

  const handleSpeak = () => { if(translated) speakText(translated, targetLang); };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Healthcare Translation App</h1>
      <div className="mb-4">
        <label className="mr-2 font-medium">Target Language:</label>
        <select value={targetLang} onChange={e => setTargetLang(e.target.value)} className="border p-1 rounded">
          <option value="es">Spanish</option>
          <option value="fr">French</option>
          <option value="hi">Hindi</option>
          <option value="zh">Chinese</option>
        </select>
      </div>
      <div className="mb-4 space-x-2">
        <button onClick={handleStart} className="bg-blue-500 text-white px-4 py-2 rounded">Start Talking</button>
        <button onClick={handleTranslate} className="bg-green-500 text-white px-4 py-2 rounded">Translate</button>
        <button onClick={handleSpeak} className="bg-purple-500 text-white px-4 py-2 rounded">Speak</button>
      </div>
      <div className="mb-2 p-2 border rounded">
        <strong>Original:</strong>
        <p>{transcript}</p>
      </div>
      <div className="mb-2 p-2 border rounded">
        <strong>Translated:</strong>
        <p>{translated}</p>
      </div>
    </div>
  );
}