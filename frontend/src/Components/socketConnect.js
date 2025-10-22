import {io} from 'socket.io-client'

const socketio = io('http://localhost:4500');
    

export default socketio;