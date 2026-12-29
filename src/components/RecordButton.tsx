import { useState } from 'react';
import { useConversation } from "@elevenlabs/react";

export const RecorderButton = () => {
  const [liveTranscript, setLiveTranscript] = useState("");

  const conversation = useConversation({
    onMessage: (message) => {
      // Append new text to our live preview
      if (message.message) {
        setLiveTranscript((prev) => prev + " " + message.message);
      }
    },
    onDisconnect: () => {
      console.log("Session ended. Final Transcript captured.");
    },
    onError: (err) => console.error("ElevenLabs Error:", err),
  });

  const isConnected = conversation.status === "connected";

  const handleToggle = async () => {
  if (isConnected) {
    await conversation.endSession();
  } else {
    try {
      await navigator.mediaDevices.getUserMedia({ audio: true });
      await conversation.startSession({
        agentId: "agent_2101kfrv6j22ejg85rjgf625m6gc",
        connectionType: 'webrtc',
      });
    } catch (err: any) {
      // This will tell you EXACTLY why it failed
      alert("Error: " + err.message);
      console.error(err);
    }
  }
    if (isConnected) {
      await conversation.endSession();
    } else {
      try {
        await navigator.mediaDevices.getUserMedia({ audio: true });
        
        await conversation.startSession({
          agentId: "agent_2101kfrv6j22ejg85rjgf625m6gc", 
          connectionType: 'webrtc', 
          // THIS IS YOUR SYSTEM PROMPT IN CODE
          overrides: {
            agent: {
              prompt: {
                prompt: `You are a SILENT professional medical scribe in Quebec. 
                        Listen to the doctor's exam notes. 
                        DO NOT SPEAK. DO NOT RESPOND
                        STAY SILENT: Do not speak back to the doctor. 
                        Your only job is to transcribe the doctor's notes into French SOAP format.
                        Be concise and clinical.
                        If you generate text, do not read it aloud.`,
              },
              firstMessage: "", // AI remains silent when starting
            },
    // tts: {
    //   speed: 1,
    // },
          },
        });
      // } catch (err) {
      //   alert("Please allow microphone access.");
      await conversation.setVolume({ volume: 0 });
      } catch (err: any) {
        alert("Error: " + (err.message || "Please allow microphone access."));
        console.error(err);
      
        
      }
    }
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <button
        onClick={handleToggle}
        className={`px-8 py-4 rounded-full font-bold text-white transition-all shadow-lg ${
          isConnected ? 'bg-red-500 scale-105' : 'bg-blue-600 hover:bg-blue-700'
        }`}
      >
        {isConnected ? "🛑 Stop Scribe" : "🎙️ Start Scribe"}
      </button>

      {/* Live Preview Box */}
      <div className="w-full mt-4 p-4 bg-slate-50 border border-slate-200 rounded-xl min-h-[120px]">
        <p className="text-[10px] uppercase font-black text-slate-400 mb-2 tracking-widest">Live Output</p>
        <p className="text-slate-600 italic text-sm leading-relaxed">
          {liveTranscript || (isConnected ? "Listening for doctor's observations..." : "Waiting to start...")}
        </p>
      </div>
    </div>
  );
};
