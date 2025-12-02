import React from 'react';
import { Trophy, Scale } from 'lucide-react';

const ScoreBoard = ({ history }) => {
  const lastJudgeMsg = [...history].reverse().find(msg => msg.role === "Judge");
  const scores = lastJudgeMsg?.scores || { "Debater A": 0, "Debater B": 0 };
  
  return (
    <div className="bg-slate-800 p-5 rounded-xl border border-slate-700 shadow-lg h-full flex flex-col sticky top-4">
      <div className="flex items-center gap-2 mb-6 border-b border-slate-700 pb-4">
        <Trophy className="text-yellow-500" />
        <h3 className="text-xl font-bold text-white">Live Scorecard</h3>
      </div>

      <div className="space-y-8 flex-1">
        
        {/* Debater A */}
        <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
            <div className="flex justify-between items-center mb-2">
                <div>
                    <span className="text-blue-400 font-bold block">Debater A</span>
                    <span className="text-xs text-slate-500 uppercase tracking-wider">Proposition (Pro)</span>
                </div>
                <span className="text-2xl font-bold text-white">{scores["Debater A"]}</span>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-3">
                <div 
                  className="bg-blue-500 h-3 rounded-full transition-all duration-1000 shadow-[0_0_10px_rgba(59,130,246,0.5)]" 
                  style={{ width: `${scores["Debater A"] * 10}%` }}
                ></div>
            </div>
        </div>

        {/* Debater B */}
        <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
            <div className="flex justify-between items-center mb-2">
                <div>
                    {/* 🟠 CHANGED: Text Color Orange */}
                    <span className="text-orange-400 font-bold block">Debater B</span>
                    <span className="text-xs text-slate-500 uppercase tracking-wider">Opposition (Con)</span>
                </div>
                <span className="text-2xl font-bold text-white">{scores["Debater B"]}</span>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-3">
                {/* 🟠 CHANGED: Bar Color Orange */}
                <div 
                  className="bg-orange-500 h-3 rounded-full transition-all duration-1000 shadow-[0_0_10px_rgba(249,115,22,0.5)]" 
                  style={{ width: `${scores["Debater B"] * 10}%` }}
                ></div>
            </div>
        </div>

        {/* Judge's Remark Box */}
        {lastJudgeMsg && (
            <div className="mt-6">
                <div className="flex items-center gap-2 text-yellow-400 mb-2">
                    <Scale size={16} />
                    <span className="text-sm font-bold">Judge's Verdict</span>
                </div>
                <div className="p-4 bg-yellow-950/30 border border-yellow-700/30 rounded-lg text-sm text-yellow-100 italic leading-relaxed">
                    "{lastJudgeMsg.content}"
                </div>
            </div>
        )}
      </div>
    </div>
  );
};

export default ScoreBoard;