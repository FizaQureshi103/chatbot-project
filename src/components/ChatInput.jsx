import dayjs from 'dayjs';
import { useState} from 'react'
import {Chatbot} from 'supersimpledev';
import LoadingSpinner from '../assets/loading-spinner.gif';


 export function ChatbotInput({chatMessages, setChatMessages}){
  const [inputText, setInputText] = useState('');

  function saveInputText(event){
      setInputText(event.target.value); 
  }

      async function sendMessage(){

        setInputText('');
        const newChatMessages = [
            ...chatMessages,
            {
                message:inputText,
                sender : "user",
                id: crypto.randomUUID(),
                time: dayjs().valueOf()
            }
        ]
    
    setChatMessages([
        ...newChatMessages,
        // This creates a temporary Loading... message.
        // Because we don't save this message in newChatMessages,
        // it will be removed later, when we add the response.
        {
        message: <img src={LoadingSpinner} className="loading-spinner" />,
        sender: 'robot',
        id: crypto.randomUUID(),
        time: dayjs().valueOf()
        }
    ]);

      const response = await Chatbot.getResponseAsync(inputText);
      setChatMessages([
            ...newChatMessages,
            {
                message:response,
                sender : "robot",
                id: crypto.randomUUID()
            }
        ]);

    }
    function handleKeyDown(event){
        if(event.key === 'Enter'){
            sendMessage();
        } else if(event.key === 'Escape'){
            setInputText('');
        }
    }

    function clearChat(){
        setChatMessages([]);
    }
    return(
        <div className="chat-input-container">
            <input
                placeholder="send a message to chatbot" 
                size="30"
                onChange={saveInputText}
                value={inputText}
                onKeyDown={handleKeyDown}
                className="chat-input"
              />
            <button 
            onClick={sendMessage}
            className="send-button"
            >Send</button>

            <button 
            onClick ={clearChat}
            className='clear-button'
            >Clear</button>
        </div>
    );
}