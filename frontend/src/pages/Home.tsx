import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [message, setMessage] = useState([""]);

  function handleJoin() {
    console.log(inputRef.current?.value);

    const ws = new WebSocket("http://localhost:8080");

    ws.onopen = () => {
      
    }

    ws.onmessage = (data) => {
      setMessage((prev) => [...prev, data.data])
    }

    // navigate("/chat-room")
  }

  return (
    <>
      <div className="w-full h-screen flex justify-center items-center">
        <div className="border border-black p-8 flex flex-col justify-center items-center gap-4">
          <input
            ref={inputRef}
            className="w-full border"
            type="text"
            placeholder="room id"
          />
          <div className="flex justify-center items-center gap-4">
            <button onClick={handleJoin} className="border p-2 bg-gray-300">
              Join room
            </button>
            <button className="border p-2 bg-gray-300">Create room</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
