// Chat Widget Functionality
document.addEventListener('DOMContentLoaded', function() {
  const chatToggle = document.querySelector('.chat-toggle');
  const chatWidget = document.querySelector('.chat-widget');

  if (chatToggle) {
    chatToggle.addEventListener('click', openChat);
  }
});

function openChat() {
  // Create chat modal
  const chatModal = document.createElement('div');
  chatModal.id = 'chatModal';
  chatModal.setAttribute('aria-modal', 'true');
  chatModal.setAttribute('aria-hidden', 'false');
  chatModal.innerHTML = `
    <div class="chat-container">
      <div class="chat-header">
        <h3>Chat with us</h3>
        <button class="chat-close" aria-label="Close chat">&times;</button>
      </div>
      <div class="chat-messages">
        <div class="chat-message bot-message">
          <p>👋 Hello! How can we help you today?</p>
        </div>
        <div class="chat-message bot-message">
          <p>We're here to answer questions about our photography services.</p>
        </div>
      </div>
      <div class="chat-input-area">
        <input type="text" id="chatInput" placeholder="Type your message..." class="chat-input">
        <button class="chat-send" aria-label="Send message">Send</button>
      </div>
    </div>
  `;

  document.body.appendChild(chatModal);

  // Close button
  const closeBtn = chatModal.querySelector('.chat-close');
  closeBtn.addEventListener('click', closeChat);

  // Send button
  const sendBtn = chatModal.querySelector('.chat-send');
  const chatInput = chatModal.querySelector('#chatInput');
  
  sendBtn.addEventListener('click', sendMessage);
  chatInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') sendMessage();
  });

  // Click outside to close
  chatModal.addEventListener('click', function(e) {
    if (e.target === chatModal) closeChat();
  });
}

function sendMessage() {
  const chatModal = document.getElementById('chatModal');
  const chatInput = chatModal.querySelector('#chatInput');
  const messagesDiv = chatModal.querySelector('.chat-messages');
  const message = chatInput.value.trim();

  if (message === '') return;

  // Add user message
  const userMessageDiv = document.createElement('div');
  userMessageDiv.className = 'chat-message user-message';
  userMessageDiv.innerHTML = `<p>${escapeHtml(message)}</p>`;
  messagesDiv.appendChild(userMessageDiv);

  chatInput.value = '';
  messagesDiv.scrollTop = messagesDiv.scrollHeight;

  // Simulate bot response
  setTimeout(() => {
    const botMessageDiv = document.createElement('div');
    botMessageDiv.className = 'chat-message bot-message';
    
    const responses = [
      'Great question! Let me help you with that.',
      'That\'s a wonderful inquiry! Would you like to schedule an appointment?',
      'We specialize in wedding photography. Would you like to know more?',
      'Thanks for reaching out! Feel free to click "Enquire Now" for more details.',
      'Absolutely! Our team is ready to assist you. Contact us for a consultation.'
    ];
    
    const randomResponse = responses[Math.floor(Math.random() * responses.length)];
    botMessageDiv.innerHTML = `<p>${randomResponse}</p>`;
    messagesDiv.appendChild(botMessageDiv);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
  }, 800);
}

function closeChat() {
  const chatModal = document.getElementById('chatModal');
  if (chatModal) {
    chatModal.remove();
  }
}

function escapeHtml(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, m => map[m]);
}
