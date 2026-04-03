import { useState } from 'react';
import { Chatbot } from 'supersimpledev';
import LoadingGif from '../assets/loading-spinner.gif';
import './ChatInput.css';


function ChatInput({chatMessages, setChatMessages}) {
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  function saveInputText(event){
    setInputText(event.target.value);
  }

  function keyInput(event) {
    if (event.key === 'Enter') {
      sendMessage();
    }
    if (event.key === 'Escape') {
      setInputText('');
    }
  }

  async function sendMessage() {
    if (isLoading || inputText === '') {
      return;
    }
    setIsLoading(true);

    const newChatMessages = [
      ...chatMessages, 
      {
        message: inputText,
        sender: 'user',
        id: crypto.randomUUID()
      }
    ]

    setChatMessages([
      ...newChatMessages,
      {
        message: <img src={LoadingGif} className="loading-spinner" />,
        sender: 'robot',
        id: crypto.randomUUID()
      }
    ])
    setInputText('');
    

    const response = await Chatbot.getResponseAsync(inputText);
    setChatMessages([
      ...newChatMessages, 
      {
        message: response,
        sender: 'robot',
        id: crypto.randomUUID()
      }
    ]);

    setIsLoading(false);
  }

  return (
    <div className="chat-input-container">
      <input 
        className="chat-input"
        placeholder="Send a message to Chatbot" 
        size="30"
        onChange={saveInputText}
        onKeyDown={keyInput}
        value={inputText}
      />
      <button
        className="send-button"
        onClick={sendMessage}
      >Send</button>
    </div>
  );
}

export default ChatInput;