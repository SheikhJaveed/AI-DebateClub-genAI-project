import React from 'react';
import { Play, FastForward, RotateCcw } from 'lucide-react';

const ControlPanel = ({ topic, setTopic, startDebate, nextStep, gameState, loading }) => {
  const isFinished = gameState?.status === "FINISHED";
  const hasStarted = !!gameState;

  return (
    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg mb-6">
      {!hasStarted ? (
        <div className="flex flex-col md:flex-row gap-4">
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Enter a controversial topic (e.g., AI vs Humanity)..."
            className="flex-1 bg-slate-900 text-white border border-slate-600 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <button
            onClick={startDebate}
            disabled={!topic || loading}
            className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-bold py-3 px-8 rounded-lg flex items-center justify-center gap-2 transition-all disabled:opacity-50"
          >
            {loading ? "Initializing..." : <><Play size={20} /> Start Debate</>}
          </button>
        </div>
      ) : (
        <div className="flex justify-between items-center">
          <div className="text-slate-300">
            <span className="font-bold text-blue-400">TOPIC:</span> {gameState.topic}
            <span className="mx-4 text-slate-600">|</span>
            <span className="font-bold text-yellow-400">STATUS:</span> {gameState.status}
          </div>
          
          {!isFinished ? (
            <button
              onClick={nextStep}
              disabled={loading}
              className="bg-green-600 hover:bg-green-500 text-white font-bold py-2 px-6 rounded-lg flex items-center gap-2 transition-all disabled:opacity-50"
            >
              {loading ? "Thinking..." : <><FastForward size={20} /> Next Turn</>}
            </button>
          ) : (
            <button
              onClick={() => window.location.reload()}
              className="bg-slate-600 hover:bg-slate-500 text-white font-bold py-2 px-6 rounded-lg flex items-center gap-2"
            >
              <RotateCcw size={20} /> New Debate
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default ControlPanel;