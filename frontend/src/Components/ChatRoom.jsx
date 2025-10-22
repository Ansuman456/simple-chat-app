import React from 'react';
import { useEffect,useState,useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './ChatRoom.css';
import {io} from 'socket.io-client'
import socketio from './socketConnect.js';

const ChatRoom = () => {
  const navigate = useNavigate();
  const socket = useRef(null);
  const [input,setInput] = useState("")

  const handleLogout = () => {
    navigate('/');
  };

  const message = [
    {
      id: 1,
      text: "Hey there! Welcome to the chat! 👋",
      sender: "bot",
      timestamp: "10:00 AM"
    },
    {
      id: 2,
      text: "Thanks! Glad to be here. This UI looks great!",
      sender: "user",
      timestamp: "10:01 AM"
    },
  ];

  const [messages,setMessages] = useState(message);

  useEffect(()=>{
    socket.current = socketio; // server gets connected
    socket.current.on("connect",()=>{
      console.log("connected:", socket.current.id);
    })
    socket.current.on("chatmsg",(msg)=>{   // listen and append when anyone send msg
      console.log("got new msg on client")
      const now = new Date();
      setMessages((prev)=>[...prev,{
        id:now.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }),
        text:msg,
        sender:'temp',
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })
      }])
    })
  },[])

  const handleSend = ()=>{
    console.log("got new msg on client")
    const now = new Date();
    setMessages((prev)=>[...prev,{
      id:now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }),
      text:input,
      sender:"user",
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      })
    }])
    setInput("")
    socket.current.emit("chatmsg",input)
  }

  return (
    <div className="chat-room">
      
      <div className="chat-main">
        <div className="chat-header">
          <div className="chat-user-info">
            <div className="user-avatar">
              <span>GC</span>
            </div>
            <div className="user-details">
              <h3>General Chat</h3>
              <span>Online</span>
            </div>
          </div>
          <div className="chat-actions">
            <button className="action-btn">
              <svg viewBox="0 0 24 24" width="24" height="24">
                <path fill="currentColor" d="M12 7a2 2 0 1 0-.001-4.001A2 2 0 0 0 12 7zm0 2a2 2 0 1 0-.001 3.999A2 2 0 0 0 12 9zm0 6a2 2 0 1 0-.001 3.999A2 2 0 0 0 12 15z"/>
              </svg>
            </button>
          </div>
        </div>
        
        <div className="chat-messages">
          {messages.map(message => (
            <div
              key={message.id}
              className={`message ${message.sender === 'user' ? 'message-sent' : 'message-received'}`}
            >
              <div className="message-content">
                <p>{message.text}</p>
                <span className="message-time">{message.timestamp}</span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="chat-input-container">
          <div className="chat-input">
            <button className="emoji-btn">
              <svg viewBox="0 0 24 24" width="24" height="24">
                <path fill="currentColor" d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10zm0-2a8 8 0 1 1 0-16 8 8 0 0 1 0 16zm-3-7a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm6 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"/>
              </svg>
            </button>
            <input
              type="text"
              placeholder="Type a message"
              className="message-input"
              value={input}
              onChange={(e)=>{setInput(e.target.value)}}
            />
            <button className="attach-btn">
              <svg viewBox="0 0 24 24" width="24" height="24">
                <path fill="currentColor" d="M1.816 15.556v.002c0 1.502.584 2.912 1.646 3.972s2.472 1.647 3.974 1.647a5.58 5.58 0 0 0 3.972-1.645l9.547-9.548c.769-.768 1.147-1.767 1.058-2.817-.079-.968-.548-1.927-1.319-2.698-1.594-1.592-4.068-1.711-5.517-.262l-7.916 7.915c-.881.881-.792 2.25.214 3.261.959.958 2.423 1.004 3.263.204l5.511-5.512c.28-.28.267-.722.053-.936l-.244-.244c-.191-.191-.567-.349-.957.04l-5.506 5.506c-.18.18-.635.127-.976-.214-.098-.097-.576-.613-.213-.973l7.915-7.917c.818-.817 2.267-.699 3.23.262.5.501.802 1.1.849 1.685.051.573-.156 1.111-.589 1.543l-9.547 9.549a3.97 3.97 0 0 1-2.829 1.171 3.975 3.975 0 0 1-2.83-1.173 3.973 3.973 0 0 1-1.172-2.828c0-1.071.415-2.076 1.172-2.83l7.209-7.211c.157-.157.264-.579.028-.814L11.5 4.36a.572.572 0 0 0-.834.018l-7.205 7.207a5.577 5.577 0 0 0-1.645 3.971z"/>
              </svg>
            </button>
            <button className="send-btn" onClick={handleSend} >
              <svg viewBox="0 0 24 24" width="24" height="24">
                <path fill="currentColor" d="M1.101 21.757L23.8 12.028 1.101 2.3l.011 7.912 13.623 1.816-13.623 1.817-.011 7.912z"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatRoom;