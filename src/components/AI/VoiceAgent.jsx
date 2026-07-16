import { useState } from 'react';
import { Mic, MicOff } from 'lucide-react';
import './VoiceAgent.css';

const VoiceAgent = () => {
  const [isListening, setIsListening] = useState(false);

  const toggleListening = () => {
    setIsListening(!isListening);
    // In a real app, you would initialize Web Speech API or Vapi.ai here
  };

  return (
    <div className="voice-agent-wrapper">
      <div className={`voice-agent-status ${isListening ? 'visible' : ''}`}>
        {isListening ? 'Listening...' : ''}
      </div>
      
      <button 
        className={`voice-agent-btn ${isListening ? 'listening' : ''}`}
        onClick={toggleListening}
        aria-label="Voice Concierge"
      >
        {isListening ? (
          <>
            <div className="pulse-ring"></div>
            <div className="pulse-ring delay"></div>
            <MicOff size={24} color="var(--color-bg)" style={{ zIndex: 2, position: 'relative' }} />
          </>
        ) : (
          <Mic size={24} color="var(--color-primary)" />
        )}
      </button>
    </div>
  );
};

export default VoiceAgent;
