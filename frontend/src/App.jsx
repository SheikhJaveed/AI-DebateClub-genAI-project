import React, { useState } from 'react';
import axios from 'axios';
import ControlPanel from './components/ControlPanel';
import DebateArena from './components/DebateArena';
import ScoreBoard from './components/ScoreBoard';
import "./App.css";
const API_URL = "http://localhost:8000";

function App() {
  const [topic, setTopic] = useState("");
  const [gameState, setGameState] = useState(null);
  const [loading, setLoading] = useState(false);

  const startDebate = async () => {
    try {
      setLoading(true);
      const res = await axios.post(`${API_URL}/start`, { topic });
      setGameState(res.data);
    } catch (error) {
      console.error("Error starting debate:", error);
    } finally {
      setLoading(false);
    }
  };

  const nextStep = async () => {
    try {
      setLoading(true);
      const res = await axios.post(`${API_URL}/step`);
      setGameState(res.data);
    } catch (error) {
      console.error("Error fetching step:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans p-4 md:p-8">
      {/* Header */}
      <header className="text-center mb-10">
        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-blue-400 via-purple-400 to-red-400 text-transparent bg-clip-text animate-gradient">
          AI DEBATE CLUB
        </h1>
        <p className="text-slate-400 mt-2">Powered by Gemini & LangChain</p>
      </header>

      <div className="max-w-7xl mx-auto">
        
        {/* Top Controls */}
        <ControlPanel 
          topic={topic} 
          setTopic={setTopic} 
          startDebate={startDebate} 
          nextStep={nextStep} 
          gameState={gameState} 
          loading={loading}
        />

        {/* Main Grid */}
        {gameState && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            
            {/* Left: Chat Arena (Takes up 3 cols) */}
            <div className="lg:col-span-3">
              <DebateArena history={gameState.history} />
            </div>

            {/* Right: Scoreboard (Takes up 1 col) */}
            <div className="lg:col-span-1 h-full">
               <ScoreBoard history={gameState.history} />
            </div>

          </div>
        )}
      </div>
    </div>
  );
}

export default App;