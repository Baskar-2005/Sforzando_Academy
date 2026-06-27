import { motion } from "framer-motion";

export function Piano() {
  const playNote = (frequency: number) => {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    const audioCtx = new AudioContextClass();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    oscillator.type = 'triangle';
    oscillator.frequency.value = frequency;
    gainNode.gain.setValueAtTime(0.4, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 1.8);
    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    oscillator.start();
    oscillator.stop(audioCtx.currentTime + 1.8);
  };

  const whiteKeys = [
    { note: "C3", freq: 130.81 }, { note: "D3", freq: 146.83 }, { note: "E3", freq: 164.81 },
    { note: "F3", freq: 174.61 }, { note: "G3", freq: 196.00 }, { note: "A3", freq: 220.00 },
    { note: "B3", freq: 246.94 }, { note: "C4", freq: 261.63 }, { note: "D4", freq: 293.66 },
    { note: "E4", freq: 329.63 }, { note: "F4", freq: 349.23 }, { note: "G4", freq: 392.00 },
    { note: "A4", freq: 440.00 }, { note: "B4", freq: 493.88 }
  ];

  const blackKeys = [
    { note: "C#3", freq: 138.59, pos: 1 }, { note: "D#3", freq: 155.56, pos: 2 },
    { note: "F#3", freq: 185.00, pos: 4 }, { note: "G#3", freq: 207.65, pos: 5 }, { note: "A#3", freq: 233.08, pos: 6 },
    { note: "C#4", freq: 277.18, pos: 8 }, { note: "D#4", freq: 311.13, pos: 9 },
    { note: "F#4", freq: 369.99, pos: 11 }, { note: "G#4", freq: 415.30, pos: 12 }, { note: "A#4", freq: 466.16, pos: 13 }
  ];

  return (
    <section id="piano" className="py-24 bg-card">
      <div className="max-w-5xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Try It Yourself — Play Our Piano</h2>
          <p className="text-muted-foreground text-lg">Click the keys below to experience the sound.</p>
        </div>
        
        <div className="relative w-full overflow-x-auto pb-8">
          <div className="min-w-[800px] flex relative bg-black p-4 rounded-xl shadow-2xl">
            {whiteKeys.map((key, i) => (
              <motion.button
                key={key.note}
                whileTap={{ scale: 0.98, backgroundColor: "#E0E7FF" }}
                onClick={() => playNote(key.freq)}
                className="w-14 h-48 bg-white border border-gray-300 rounded-b-md mx-[1px] shadow-sm relative z-0"
              />
            ))}
            
            {blackKeys.map((key) => (
              <motion.button
                key={key.note}
                whileTap={{ scale: 0.95, backgroundColor: "#4F46E5" }}
                onClick={() => playNote(key.freq)}
                className="absolute w-8 h-28 bg-gray-900 rounded-b-sm shadow-md z-10"
                style={{ left: `calc(1rem + ${key.pos * 56}px - 16px)` }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
