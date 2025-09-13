const knowledgeBase = {
  greetings: ["Hello! How can I assist you today?", "Hi there! What campus info do you need?"],
  schedule: "The class schedule is available on the portal from 8 AM to 6 PM.",
  dining: "Dining hall timings: 8 AM - 10 PM. Today's menu includes rice, vegetables, chicken, and salad.",
  library: "Library is open 9 AM - 8 PM. You can check book availability online.",
  facilities: "Campus facilities include gyms, labs, sports fields, and computer labs.",
  admin: "Administrative procedures such as leave requests and fee payment are available online.",
  thanks: ["You're welcome!", "No problem!", "Happy to help!"],
  unknown: ["I am not sure about that. Ask about schedules, dining, library, facilities, or admin."]
};

// Send message
function sendMessage() {
  const input = document.getElementById("user-input");
  const message = input.value.trim();
  if (!message) return;

  displayMessage(message, "user-message");
  input.value = "";

  // Show typing indicator
  const chatBody = document.getElementById("chat-body");
  const typingDiv = document.createElement("div");
  typingDiv.className = "typing";
  typingDiv.innerHTML = `<div class="dot"></div><div class="dot"></div><div class="dot"></div>`;
  chatBody.appendChild(typingDiv);
  chatBody.scrollTop = chatBody.scrollHeight;

  setTimeout(() => {
    typingDiv.remove();
    const botReply = getBotResponse(message);
    displayMessage(botReply, "bot-message");
  }, 700); // bot "thinking" time
}

// Display message
function displayMessage(message, className) {
  const chatBody = document.getElementById("chat-body");
  const msgDiv = document.createElement("div");
  msgDiv.className = "message " + className;
  msgDiv.innerText = message;
  chatBody.appendChild(msgDiv);
  chatBody.scrollTop = chatBody.scrollHeight;
}

// Get bot response
function getBotResponse(message) {
  const msg = message.toLowerCase();

  if (/hi|hello|hey|good morning|good afternoon/.test(msg)) return randomResponse(knowledgeBase.greetings);
  if (/thank|thanks|thx/.test(msg)) return randomResponse(knowledgeBase.thanks);
  if (msg.includes("schedule")) return knowledgeBase.schedule;
  if (msg.includes("dining") || msg.includes("food") || msg.includes("canteen")) return knowledgeBase.dining;
  if (msg.includes("library") || msg.includes("books")) return knowledgeBase.library;
  if (msg.includes("facilities") || msg.includes("gym") || msg.includes("lab") || msg.includes("sports")) return knowledgeBase.facilities;
  if (msg.includes("admin") || msg.includes("procedure") || msg.includes("document")) return knowledgeBase.admin;

  return randomResponse(knowledgeBase.unknown);
}

function randomResponse(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}
