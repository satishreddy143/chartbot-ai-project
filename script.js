const chatWindow = document.getElementById("chat-window");
const input = document.getElementById("user-input");

const intents = [
  {
    keywords: ["hi", "hello", "hey"],
    reply: "Hello! How can I assist you today?",
  },
  {
    keywords: ["who are you", "what are you"],
    reply: "I am a demo AI Chatbot built using JavaScript intent-based logic.",
  },
  {
    keywords: ["project", "presentation"],
    reply:
      "This chatbot demonstrates UI, message handling & rule-based NLP logic.",
  },
  {
    keywords: ["team", "members"],
    reply: "This project was developed as a team collaboration demo.",
  },
  {
    keywords: ["thank", "thanks"],
    reply: "You're welcome! Happy to help.",
  },
];

function addMessage(text, sender) {
  const div = document.createElement("div");
  div.className = `message ${sender}`;
  div.innerText = text;
  chatWindow.appendChild(div);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function getBotReply(message) {
  const msg = message.toLowerCase();

  for (let intent of intents) {
    if (intent.keywords.some((k) => msg.includes(k))) {
      return intent.reply;
    }
  }

  return "Sorry, I didn’t understand that — but I am still learning!";
}

function sendMessage() {
  const message = input.value.trim();
  if (!message) return;

  addMessage(message, "user");
  input.value = "";

  setTimeout(() => {
    const reply = getBotReply(message);
    addMessage(reply, "bot");
  }, 500);
}
