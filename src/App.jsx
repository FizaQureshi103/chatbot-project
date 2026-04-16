import { useState, useEffect} from 'react';
import {ChatbotInput} from './components/ChatInput';
import ChatMessages from './components/ChatMessages';
import './App.css'
import { chatbot } from 'supersimpledev';


 function App(){
    const [chatMessages, setChatMessages]= useState( JSON.parse(localStorage.getItem('messages')) || []);

    //const [chatMessages, setChatMessages] = array; //shortcut of array disructuring
    //const chatMessages = array[0];
    //const setChatMessages = array[1];

        useEffect(() =>{
            chatbot.addResponses({
                'goodbye': 'GoodBye. Have a greate day',
                'give me unique id': function(){
                    return `sure, Here is a unique ID : ${crypto.randomUUID()}`
                }
            })
        }, [])


        useEffect(() => {
            localStorage.setItem('messages', JSON.stringify(chatMessages));
        }, [chatMessages]);

    return(
        <div className="app-container">

            {chatMessages.length === 0 &&(
                <p className="welcome-msg">
                    Welcome to the chatbot project! Send a message using the textbox below.
                </p>
            )}
            <ChatMessages 
                chatMessages = {chatMessages}
            />
            <ChatbotInput 
                chatMessages = {chatMessages}
                setChatMessages = {setChatMessages}
            />
        </div>
        

    );
  
}

export default App
