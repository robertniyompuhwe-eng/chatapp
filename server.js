const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path= require('path');
const { count } = require("console");

const app = express();
const server = http.createServer(app);
app.use(express.static(path.join(__dirname)))



const io = new Server(server,{
    cors:{
        origin:'*',
        method:["GET","POST"]
    }
})
let usersCount=0;

io.on('connection', (socket) => {
    console.log(`New user connected: ${socket.id}`);
    io.emit('connected', {
        message:'know you are connected',
        user:usersCount++
    });

  socket.on('chatMessage',(data)=>{
    socket.broadcast.emit('message',{
   username:`user ${data.user}`,
    text:data.message,
    time:new Date().toLocaleTimeString()
  })  
    })
    
  
















   socket.on('disconnect',()=>{
        console.log('the user is disconnected') })
   })

   








server.listen(5000, () => {
    console.log("Server is running on http://localhost:5000");
})
