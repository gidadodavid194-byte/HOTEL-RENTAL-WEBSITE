import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Layout/Navbar';
import Footer from './components/Layout/Footer';
import Home from './pages/Home';
import Rooms from './pages/Rooms';
import Booking from './pages/Booking';
import Chatbot from './components/AI/Chatbot';
import VoiceAgent from './components/AI/VoiceAgent';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/rooms" element={<Rooms />} />
          <Route path="/booking" element={<Booking />} />
        </Routes>
      </main>
      <Footer />
      
      {/* Global AI Assistants */}
      <Chatbot />
      <VoiceAgent />
    </div>
  );
}

export default App;
