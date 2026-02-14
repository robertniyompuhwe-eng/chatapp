const content = document.getElementById('content');
const text = document.getElementById('text');
const sendButton = document.getElementById('sendButton');
const chat = document.getElementById('chat-container');

const socket = io("http://localhost:5000");
let connected = false;
let userName='';

socket.on("connect", () => {
    console.log("Connected! ID:", socket.id);
    content.textContent = "✅ Connected to server";
    content.className = "connected";
    connected = true;
});

socket.on("connected", (data) => {
    userName=data.user
    console.log("Server Message:", data);
});

socket.on("connect_error", () => {
    content.textContent = "❌ Failed to connect to Port 5000";
    content.className = "error";
});

// Receive messages from server
socket.on('message', (data) => {
    displayMessage(data.username, data.text, false);
});

// Send message function
function sendMsg() {
    const message = text.value.trim();
    
    if (message && connected) {
        // Send to server
        socket.emit('chatMessage',{ message,
            user:userName
        });
        
        // Display message
        displayMessage('You', message, true);
        
        // Clear input
        text.value = '';
        text.focus();
    } else if (!message) {
        alert('Please type a message!');
    } else if (!connected) {
        alert('Not connected to server!');
    }
}

// Display message in chat
function displayMessage(username, message, isMe) {
    const msg = document.createElement('p');
    msg.style.background = isMe ? '#d4edff' : '#f9f9f9';
    msg.style.textAlign = isMe ? 'right' : 'left';
    msg.innerHTML = `<strong>${username}:</strong> ${message}`;
    chat.appendChild(msg);
    
    // Auto scroll to bottom
    chat.scrollTop = chat.scrollHeight;
}

// Enter key to send
text.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMsg();
    }
});