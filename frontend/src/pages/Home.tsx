import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [inviteUrl, setInviteUrl] = useState("");
  const [copyLabel, setCopyLabel] = useState("Copy");
  const [roomId, setRoomId] = useState("");

  function handleJoin() {
    const enteredRoomId = inputRef.current?.value.trim();

    if (!enteredRoomId) {
      return;
    }

    navigate("/chat-room", { state: { roomId: enteredRoomId } });
  }

  function handleCreateRoom() {
    const generatedRoomId = `room-${Date.now().toString(36)}`;
    const url = `${window.location.origin}/chat-room?roomId=${generatedRoomId}`;

    setRoomId(generatedRoomId);
    setInviteUrl(url);
    setCopyLabel("Copy");
    setIsModalOpen(true);
  }

  async function handleCopyInvite() {
    if (!inviteUrl) return;

    try {
      await navigator.clipboard.writeText(inviteUrl);
      setCopyLabel("Copied!");
    } catch (err) {
      console.error("Failed to copy invite URL:", err);
      setCopyLabel("Failed");
    }
  }

  function handleJoinCreatedRoom() {
    if (!roomId) return;

    setIsModalOpen(false);
    navigate("/chat-room", { state: { roomId } });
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
            <button
              onClick={handleCreateRoom}
              className="border p-2 bg-gray-300"
            >
              Create room
            </button>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-[26rem] shadow-lg">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">Room created</h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-gray-500 text-xl"
              >
                ×
              </button>
            </div>

            <p className="text-sm text-gray-600 mb-2">Invite link</p>
            <div className="flex items-center gap-2 mb-4">
              <input
                readOnly
                value={inviteUrl}
                className="border border-gray-300 rounded p-2 flex-1 w-full"
              />
              <button
                onClick={handleCopyInvite}
                className="border border-gray-300 rounded px-3 py-2 bg-gray-100 whitespace-nowrap"
              >
                {copyLabel}
              </button>
            </div>

            <button
              onClick={handleJoinCreatedRoom}
              className="w-full border p-2 bg-blue-500 text-white rounded"
            >
              Join room
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Home;
