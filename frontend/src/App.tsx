import './App.css'
import { BrowserRouter, Route, Router, Routes } from 'react-router-dom'
import ChatRoom from './pages/ChatRoom'
import Home from './pages/Home'

function App() {


  return (
    <>
      <BrowserRouter>

          <Routes>

            <Route path='/' element={<Home />} />
            <Route path='/chat-room' element={<ChatRoom />} />

          </Routes> 

      </BrowserRouter>
    </>
  )
}

export default App
