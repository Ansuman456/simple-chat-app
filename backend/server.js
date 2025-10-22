import express from 'express';
import { createServer } from 'node:http';
import { Server } from 'socket.io';

const app = express();
const server = createServer(app);

const io = new Server(server,{
    cors: {
        origin: '*'
    }
});

io.on('connection', (socket) => {
    console.log('a user connected', socket.id);
    socket.on("joinRoom",async (userName)=>{
        console.log(`${userName} is joining`)
        await socket.join("Group")  // joined to the room 
        socket.to("Group").emit("roomNotice",userName) // notify to everyone else that someone joined in this group
    })
    socket.on("chatmsg",(msg)=>{
        console.log("got msg:", msg);
    console.log("rooms for this socket:", socket.rooms);
        socket.to("Group").emit("chatmsg",msg)
    })
});

app.get('/', (req, res) => {
  res.send('<h1>Hello world</h1>');
});



server.listen(4500, () => {
  console.log('server running at http://localhost:4500');
});