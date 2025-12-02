import React, { useEffect, useRef, useState } from 'react';
import { User, Gavel, Mic2, Bot, Volume2, VolumeX } from 'lucide-react';

const DebateArena = ({ history }) => {
  const scrollRef = useRef(null);
  const [isMuted, setIsMuted] = useState(false);
  const lastSpokenIndex = useRef(-1); // Tracks which message was last spoken

  // --- Scroll to bottom on new message ---
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  // 1. 👇 DEFINE THE FUNCTION FIRST
  const speakText = (msg) => {
    // Cancel previous speech to avoid overlapping
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(msg.content);
    const voices = window.speechSynthesis.getVoices();
    
    // Assign different voice tones based on Role
    if (msg.role === "Debater A") {
        utterance.pitch = 0.9; // Lower, serious
        utterance.rate = 1.0;
        const maleVoice = voices.find(v => v.name.includes("Male") || v.name.includes("David") || v.name.includes("Google US English"));
        if (maleVoice) utterance.voice = maleVoice;
    } 
    else if (msg.role === "Debater B") {
        utterance.pitch = 1.1; // Slightly higher, energetic
        utterance.rate = 1.05;
        const femaleVoice = voices.find(v => v.name.includes("Female") || v.name.includes("Zira") || v.name.includes("Google UK English Female"));
        if (femaleVoice) utterance.voice = femaleVoice;
    } 
    else if (msg.role === "Judge") {
        utterance.pitch = 0.6; // Deep, slow, authoritative
        utterance.rate = 0.9;
    }
    
    window.speechSynthesis.speak(utterance);
  };

  // 2. 👇 THEN USE IT IN USEEFFECT
  useEffect(() => {
    if (isMuted || history.length === 0) return;

    // Only speak the newest message
    const lastMsgIndex = history.length - 1;
    if (lastMsgIndex > lastSpokenIndex.current) {
        const msg = history[lastMsgIndex];
        speakText(msg);
        lastSpokenIndex.current = lastMsgIndex;
    }
  }, [history, isMuted]); // Note: In a strict linter, you might need to wrap speakText in useCallback, but this will work for now.

  return (
    <div className="bg-slate-900 rounded-xl border border-slate-800 shadow-inner h-[600px] flex flex-col relative">
        
        {/* Mute Toggle Button */}
        <button 
            onClick={() => setIsMuted(!isMuted)}
            className="absolute top-4 right-4 z-20 p-2 bg-slate-800 rounded-full border border-slate-600 hover:bg-slate-700 text-white transition-all"
            title={isMuted ? "Unmute Voice" : "Mute Voice"}
        >
            {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} className="text-green-400" />}
        </button>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {history.length === 0 && (
                <div className="h-full flex flex-col items-center justify-center text-slate-600 opacity-50">
                    <Bot size={64} />
                    <p className="mt-4">Arena is empty. Start the debate!</p>
                </div>
            )}
            
            {history.map((msg, index) => (
                <MessageBubble key={index} msg={msg} />
            ))}
            <div ref={scrollRef} />
        </div>
    </div>
  );
};

const MessageBubble = ({ msg }) => {
  const isA = msg.role === "Debater A";
  const isB = msg.role === "Debater B";
  const isJudge = msg.role === "Judge";
  const isMod = msg.role === "Moderator";

  let align = "start";
  let bubbleStyle = "bg-slate-700 text-slate-200";
  let Icon = Mic2;
  let label = msg.role;
  let subLabel = "";

  if (isA) {
    align = "mr-auto";
    bubbleStyle = "bg-blue-900/80 border border-blue-600/50 text-blue-100 rounded-tl-none";
    Icon = User;
    subLabel = "(Pro)";
  } else if (isB) {
    align = "ml-auto";
    bubbleStyle = "bg-orange-900/80 border border-orange-600/50 text-orange-100 rounded-tr-none";
    Icon = User;
    subLabel = "(Con)";
  } else if (isJudge) {
    align = "mx-auto w-3/4";
    bubbleStyle = "bg-yellow-900/40 border border-yellow-600 text-yellow-200 text-center";
    Icon = Gavel;
  } else if (isMod) {
    align = "mx-auto w-full";
    bubbleStyle = "bg-transparent text-slate-400 text-xs font-mono text-center uppercase tracking-widest py-1";
    Icon = null;
  }

  if (isMod) {
    return <div className={`${align} my-4`}>--- {msg.content} ---</div>;
  }

  return (
    <div className={`flex flex-col max-w-[80%] ${align}`}>
        <div className={`flex items-center gap-2 mb-1 ${isB ? 'flex-row-reverse' : ''} ${isJudge ? 'justify-center' : ''}`}>
            {Icon && <Icon size={14} className="opacity-70" />}
            <span className="text-xs font-bold opacity-70">
                {label} <span className="font-normal opacity-50">{subLabel}</span>
            </span>
        </div>
        <div className={`p-4 rounded-xl shadow-md backdrop-blur-sm ${bubbleStyle}`}>
            <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
            {isJudge && msg.scores && (
                <div className="mt-3 pt-3 border-t border-yellow-700/30 flex justify-center gap-6 text-sm font-mono">
                    <span className="text-blue-300">A: {msg.scores["Debater A"]}</span>
                    <span className="text-orange-300">B: {msg.scores["Debater B"]}</span>
                </div>
            )}
        </div>
    </div>
  );
};

export default DebateArena;