import { useRef, useState } from "react";

const ChatRoom = () => {
  const messageInputRef = useRef<HTMLInputElement | null>(null); 
  const [messages, setMessages] = useState(["hello"]);

    const ws = new WebSocket("http://localhost:8080");
    
    ws.onopen = () => {
      ws.send(JSON.stringify({
        "type": "join",
        "payload": {
          "roomId": "101"
        }
      }))
    }

    ws.onmessage = (response) => {
      setMessages((prev) => [...prev, response.data])
    }

    const handleSendMessage = () => {
      const messageToSend = messageInputRef.current?.value;
      ws.send(JSON.stringify({
        "type": "chat",
        "payload": {
          "message": messageToSend
        }
      }))
      console.log(messageToSend)
    }

  return (
    <>
      <div className="w-full h-screen flex justify-center items-center ">
        <div className="border border-black rounded-xl w-[62rem] h-[42rem]">
          <div className="border border-black rounded-lg p-2 font-semibold m-2 h-[90%] text-black">
            <div className="w-fit">
              {messages.map((message) => <div key="" className="bg-red-300 rounded-xl mb-2 px-4 py-2">{message}</div>)}
            </div>
          </div>
          <div className="w-[98.5%] h-[6%] m-2 flex justify-center items-center gap-x-2"> 
            <input ref={messageInputRef} className="border border-black rounded-lg flex justify-start items-center w-full p-2" placeholder="Message" />
            <button onClick={handleSendMessage} className="rounded-lg bg-blue-500 text-white p-2">Send</button>  
          </div>
        </div>
      </div>
    </>
  )
}

export default ChatRoom
