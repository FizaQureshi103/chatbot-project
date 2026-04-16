
import { useEffect, useRef} from 'react';
import ChatMessage  from './ChatMessage';

function ChatMessages({chatMessages}){
    const chatMessagesRef = useRef(null);

    useEffect(() => {
        const containerElem = chatMessagesRef.current;
        if(containerElem){
            containerElem.scrollTop = containerElem.scrollHeight;
        }
    })

    return(
        <div className="chat-message-container" ref = {chatMessagesRef}>
        {chatMessages.map((chatMessage) => {
            return(
                <ChatMessage
                    message = {chatMessage.message}
                    sender = {chatMessage.sender}
                    time = {chatMessage.time}
                    key = {chatMessage.id}
                />
            );
            })}      
        </div>
    );
        
}

export default ChatMessages;