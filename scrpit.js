document.addEventListener("DOMContentLoaded", () => {
  const chatContainer = document.getElementById("chat-container");

  // Simulate chatbot initialization
  setTimeout(() => {
    chatContainer.innerHTML = `
      <h2>Welcome to Support AI</h2>
      <p>How can we assist you today?</p>
      <input type="text" id="userInput" placeholder="Type your message..." />
      <button id="sendBtn">Send</button>
      <div id="chatLog"></div>
    `;

    const sendBtn = document.getElementById("sendBtn");
    const userInput = document.getElementById("userInput");
    const chatLog = document.getElementById("chatLog");

    sendBtn.addEventListener("click", () => {
      const message = userInput.value.trim();
      if (message) {
        const userMsg = document.createElement("p");
        userMsg.textContent = "You: " + message;
        chatLog.appendChild(userMsg);

        const botMsg = document.createElement("p");
        botMsg.textContent = "Support AI: Thank you for your message. We'll assist you shortly.";
        chatLog.appendChild(botMsg);

        userInput.value = "";
      }
    });
  }, 1500);
});