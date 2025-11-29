import React, { useState, useEffect } from 'react';

const VoiceInterface = ({ onCommand }) => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');

  useEffect(() => {
    let recognition = null;
    
    if ('webkitSpeechRecognition' in window) {
      recognition = new window.webkitSpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;

      recognition.onstart = () => {
        console.log('Voice recognition activated');
      };

      recognition.onresult = (event) => {
        const transcript = Array.from(event.results)
          .map(result => result[0])
          .map(result => result.transcript)
          .join('');
        
        setTranscript(transcript);
        processCommand(transcript.toLowerCase());
      };

      recognition.onerror = (event) => {
        console.error('Speech recognition error', event.error);
      };

      recognition.onend = () => {
        console.log('Voice recognition ended');
        if (isListening) {
          recognition.start();
        }
      };
    }

    const processCommand = (command) => {
      if (command.includes('add product')) {
        onCommand('addProduct');
      } else if (command.includes('view orders') || command.includes('show orders')) {
        onCommand('viewOrders');
      } else if (command.includes('logout')) {
        onCommand('logout');
      } else if (command.includes('edit product')) {
        onCommand('editProduct');
      }
    };

    return () => {
      if (recognition) {
        recognition.stop();
      }
    };
  }, [isListening, onCommand]);

  const toggleListening = () => {
    setIsListening(!isListening);
    if (!isListening) {
      if ('webkitSpeechRecognition' in window) {
        const recognition = new window.webkitSpeechRecognition();
        recognition.start();
      }
    }
  };

  return (
    <div className="voice-interface">
      <button 
        className={`voice-btn ${isListening ? 'active' : ''}`} 
        onClick={toggleListening}
      >
        {isListening ? 'Stop Voice' : 'Start Voice'}
      </button>
      {isListening && (
        <div className="voice-status">
          <span className="listening-indicator">Listening...</span>
          {transcript && <p className="transcript">Heard: {transcript}</p>}
        </div>
      )}
    </div>
  );
};

export default VoiceInterface;