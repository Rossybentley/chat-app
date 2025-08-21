"use Strict";
const bolajiSelectorBtn = document.querySelector("#bolaji-selector");
const qudusSelectorBtn = document.querySelector("#qudus-selector");
const chatHeader = document.querySelector(".chat-header");
const chatMessages = document.querySelector(".chat-messages");
const chatInputForm = document.querySelector(".chat-input-form");
const chatInput = document.querySelector(".chat-input");
const clearChatBtn = document.querySelector(".clear-chat-button");

const messages = JSON.parse(localStorage.getItem("messages")) || [];

const createChatMessageElement = (message) => `
<div class="message ${message.sender === "Bolaji" ? "blue-bg" : "gray-bg"}">
  <div class="message-sender">${message.sender}</div>
  <div class="message-text">${message.text}</div>
  <div class="message-timestamp">${message.timestamp}</div>
</div>
`;

window.onload = () => {
  chatMessages.innerHTML = ""; // Clear any hardcoded HTML
  messages.forEach((message) => {
    chatMessages.innerHTML += createChatMessageElement(message);
  });
};

let messageSender = "Bolaji";

const updateMessengerSender = (name) => {
  messageSender = name;
  chatHeader.innerText = `${messageSender} chatting...`;
  chatInput.placeholder = `Type here, ${messageSender}...`;

  if (name === "Bolaji") {
    bolajiSelectorBtn.classList.add("active-person");
    qudusSelectorBtn.classList.remove("active-person");
  }
  if (name === "Qudus") {
    qudusSelectorBtn.classList.add("active-person");
    bolajiSelectorBtn.classList.remove("active-person");
  }

  chatInput.focus();
};

bolajiSelectorBtn.onclick = () => updateMessengerSender("Bolaji");
qudusSelectorBtn.onclick = () => updateMessengerSender("Qudus");

const sendMessage = (e) => {
  e.preventDefault();

  if (!chatInput.value.trim()) return; // Prevent empty messages

  const timestamp = new Date().toLocaleString("en-US", {
    hour: "numeric",
    minute: "numeric",
    hour12: true,
  });
  const message = {
    sender: messageSender,
    text: chatInput.value,
    timestamp,
  };

  messages.push(message);
  localStorage.setItem("messages", JSON.stringify(messages)); // FIXED
  chatMessages.innerHTML += createChatMessageElement(message);

  chatInputForm.reset();
  chatMessages.scrollTop = chatMessages.scrollHeight;
};

chatInputForm.addEventListener("submit", sendMessage);

clearChatBtn.addEventListener("click", () => {
  localStorage.removeItem("messages"); // Only remove messages
  chatMessages.innerHTML = "";
  messages.length = 0;
});
