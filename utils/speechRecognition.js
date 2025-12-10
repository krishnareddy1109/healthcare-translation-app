export function startRecognition(onResult, lang = "en-US") {
  const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
  recognition.continuous = true;
  recognition.interimResults = true;
  recognition.lang = lang;
  recognition.onresult = (event) => {
    const transcript = Array.from(event.results).map(result => result[0].transcript).join("");
    onResult(transcript);
  };
  recognition.start();
  return recognition;
}