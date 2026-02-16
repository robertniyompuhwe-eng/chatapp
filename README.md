# 💬 Real-Time Chat Application

A simple, real-time chat application built with Node.js, Express, and Socket.IO. Chat with multiple users instantly over your local network!

![Chat App](https://img.shields.io/badge/Socket.IO-4.7.2-green)
![Node.js](https://img.shields.io/badge/Node.js-Required-brightgreen)
![License](https://img.shields.io/badge/License-MIT-blue)

---

## ✨ Features

- ✅ **Real-time messaging** - Messages appear instantly for all connected users
- ✅ **Multiple users** - Support for unlimited simultaneous users
- ✅ **User notifications** - See when users join or leave the chat
- ✅ **Auto-generated usernames** - Each user gets a unique identifier
- ✅ **Message timestamps** - All messages show the time they were sent
- ✅ **Network support** - Access from any device on your local network
- ✅ **Clean UI** - Simple, modern, and responsive design
- ✅ **No registration required** - Just open and start chatting

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14.0.0 or higher)
- **npm** (comes with Node.js)

Check if you have them installed:
```bash
node --version
npm --version
```

If not installed, download from: https://nodejs.org/

---

## 🚀 Installation

### 1. Clone or Download the Repository

```bash
# Clone with git
git clone https://github.com/yourusername/chat-app.git
cd chat-app

# Or download and extract the ZIP file
```

### 2. Install Dependencies

```bash
npm install
```

This will install:
- `express` - Web server framework
- `socket.io` - Real-time communication library

### 3. Project Structure

Make sure your project has this structure:

```
chat-app/
├── server.js           # Node.js server
├── public/
│   ├── index.html      # Chat interface
│   └── socket.js       # Client-side JavaScript
├── package.json        # Project dependencies
└── README.md          # This file
```

---

## 🎮 Usage

### Starting the Server

```bash
node server.js
```

You should see:
```
🚀 Server is running!
📱 Local: http://localhost:5000
🌐 Network: http://192.168.1.100:5000

Share the Network URL with others on your WiFi!
```

### Accessing the Chat

#### Option 1: Same Computer (Multiple Tabs/Browsers)
1. Open your browser
2. Go to `http://localhost:5000`
3. Open more tabs/browsers to simulate multiple users
4. Start chatting!

#### Option 2: Other Devices on Same WiFi
1. Note the Network URL from the server console (e.g., `http://192.168.1.100:5000`)
2. On any device connected to the same WiFi:
   - Phone: Open browser → Enter the Network URL
   - Tablet: Open browser → Enter the Network URL
   - Another PC: Open browser → Enter the Network URL
3. Start chatting across devices!

---

## 💻 Configuration

### Changing the Port

Edit `server.js`:
```javascript
const PORT = 5000; // Change to your desired port
```

### Customizing Usernames

Edit `server.js` to modify username generation:
```javascript
const username = `User_${socket.id.substring(0, 4)}`;
// Change to your preferred format
```

### Styling

Edit `public/index.html` to customize the look:
- Modify the `<style>` section for colors, fonts, and layout
- Change container widths, chat height, button colors, etc.

---

## 🔧 Troubleshooting

### Issue: Can't connect from another device

**Solution:**
1. **Check Firewall:**
   - Windows: Allow Node.js through Windows Firewall
   - Go to: Control Panel → Windows Defender Firewall → Allow an app
   - Add `node.exe` (usually in `C:\Program Files\nodejs\node.exe`)

2. **Verify Network:**
   - Ensure all devices are on the **same WiFi network**
   - Some guest networks isolate devices

3. **Check Server:**
   - Make sure server is running
   - Server must listen on `0.0.0.0` (already configured)

### Issue: Port 5000 already in use

**Solution:**
```bash
# Kill process using port 5000 (Windows)
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Or change the port in server.js to something else (e.g., 3000, 8080)
```

### Issue: Messages not appearing

**Solution:**
1. Check browser console (F12) for errors
2. Verify Socket.IO connection status
3. Restart the server
4. Clear browser cache and reload

### Issue: Can't install dependencies

**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules
npm install

# Or use --legacy-peer-deps flag
npm install --legacy-peer-deps
```

---

## 🌐 Deploying to the Internet

To make your chat accessible from anywhere (not just local network):

### Option 1: Railway.app (Recommended - Free)
1. Sign up at https://railway.app/
2. Create new project → Deploy from GitHub
3. Railway automatically detects Node.js app
4. Get your public URL!

### Option 2: Render.com (Free Tier Available)
1. Sign up at https://render.com/
2. New Web Service → Connect repository
3. Build command: `npm install`
4. Start command: `node server.js`
5. Deploy!

### Option 3: Heroku
1. Install Heroku CLI
2. Create `Procfile`:
   ```
   web: node server.js
   ```
3. Deploy:
   ```bash
   heroku create
   git push heroku main
   ```

**Note:** Update the Socket.IO connection in `public/socket.js` to use your deployed URL:
```javascript
const socket = io("https://your-app-name.railway.app");
```

---

## 📝 How It Works

### Server Side (server.js)
1. Creates an Express server with Socket.IO
2. Serves static files from the `public` folder
3. Listens for Socket.IO connections
4. Handles events:
   - `connection` - New user joins
   - `chatMessage` - User sends a message
   - `disconnect` - User leaves

### Client Side (public/socket.js)
1. Connects to the Socket.IO server
2. Sends messages when user clicks "Send" or presses Enter
3. Listens for incoming messages
4. Updates the chat interface in real-time

### Communication Flow
```
User types message
    ↓
Client: socket.emit('chatMessage', message)
    ↓
Server: Receives message
    ↓
Server: io.emit('message', {username, text, time})
    ↓
All Clients: Receive and display message
```

---

## 🛠️ Built With

- **[Node.js](https://nodejs.org/)** - JavaScript runtime
- **[Express](https://expressjs.com/)** - Web framework
- **[Socket.IO](https://socket.io/)** - Real-time communication
- **HTML/CSS/JavaScript** - Frontend

---

## 📚 API Reference

### Socket Events

#### Client → Server

| Event | Parameters | Description |
|-------|-----------|-------------|
| `chatMessage` | `message: string` | Send a chat message |

#### Server → Client

| Event | Parameters | Description |
|-------|-----------|-------------|
| `connected` | `message: string` | Welcome message on connection |
| `message` | `{username, text, time}` | Broadcast chat message |

### Example Usage

**Sending a message:**
```javascript
socket.emit('chatMessage', 'Hello everyone!');
```

**Receiving messages:**
```javascript
socket.on('message', (data) => {
    console.log(`${data.username}: ${data.text}`);
});
```

---

## 🎨 Customization Ideas

### Add User Login
Allow users to choose their own username before entering chat

### Private Messaging
Add functionality to send direct messages to specific users

### Message History
Store messages in a database and load chat history on connect

### Typing Indicators
Show "User is typing..." when someone is composing a message

### Emoji Support
Add emoji picker for more expressive messaging

### File Sharing
Allow users to share images and files

### Multiple Chat Rooms
Create different rooms/channels for different topics

---

## 🐛 Known Issues

- Usernames are auto-generated and can't be customized (yet)
- No message persistence - messages are lost when server restarts
- No user authentication or moderation
- Limited to plain text messages (no images/files)

---

## 🤝 Contributing

Contributions are welcome! Here's how:

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see below for details:

```
MIT License

Copyright (c) 2025 [Your Name]

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 📞 Support

If you need help:

- 📧 Email: your.email@example.com
- 🐛 Issues: [GitHub Issues](https://github.com/yourusername/chat-app/issues)
- 💬 Discussions: [GitHub Discussions](https://github.com/yourusername/chat-app/discussions)

---

## 🙏 Acknowledgments

- Socket.IO team for the amazing real-time library
- Express.js community
- All contributors and users

---

## 📸 Screenshots

### Main Chat Interface
```
┌─────────────────────────────────────┐
│  💬 Chat Room                       │
│  ✅ Connected                       │
├─────────────────────────────────────┤
│ ┌─────────────────────────────────┐ │
│ │ System: Welcome User_abc1!      │ │
│ │ User_abc1: Hello everyone!      │ │
│ │ User_def4: Hi there!            │ │
│ │ User_abc1: How are you?         │ │
│ └─────────────────────────────────┘ │
├─────────────────────────────────────┤
│ [Type a message...        ] [Send]  │
└─────────────────────────────────────┘
```

---

## 🔮 Future Enhancements

- [ ] User authentication
- [ ] Message persistence with database
- [ ] Private messaging
- [ ] Typing indicators
- [ ] Read receipts
- [ ] Emoji support
- [ ] File sharing
- [ ] Multiple chat rooms
- [ ] User avatars
- [ ] Message reactions
- [ ] Dark mode
- [ ] Mobile app version

---

## 📊 Project Stats

- **Lines of Code:** ~300
- **Files:** 4
- **Dependencies:** 2
- **Development Time:** Variable
- **Skill Level:** Beginner to Intermediate

---

## 🎓 Learning Resources

Want to learn more about the technologies used?

- **Socket.IO Tutorial:** https://socket.io/get-started/chat
- **Express.js Guide:** https://expressjs.com/en/guide/routing.html
- **Node.js Documentation:** https://nodejs.org/en/docs/

---

**Made with ❤️ using Node.js and Socket.IO**

---

*Last Updated: February 2025*
