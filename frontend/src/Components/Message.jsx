import React from 'react';
import './Message.css';

const Message = ({ message, isSent }) => {
  return (
    <div className={`message ${isSent ? 'message-sent' : 'message-received'}`}>
      <div className="message-content">
        <p>{message.text}</p>
        <span className="message-time">{message.timestamp}</span>
      </div>
    </div>
  );
};

export default Message;