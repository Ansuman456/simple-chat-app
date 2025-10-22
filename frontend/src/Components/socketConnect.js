import {io} from 'socket.io-client'

const socketio = io('https://simple-chat-app-febs.onrender.com/');
    

export default socketio;