import { useEffect, useRef, useState } from "react";

export default function Valentine() {
  const [noPosition, setNoPosition] = useState({ top: "55%", left: "60%" });
  const [text, setText] = useState("");
  const [accepted, setAccepted] = useState(false);
  const audioRef = useRef(null);

  const fullText = "Will you be my Valentine? 💘";

  /* Typing Effect */
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, index));
      index++;
      if (index > fullText.length) clearInterval(interval);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  /* Move NO button */
  const moveNoButton = () => {
    const randomTop = Math.floor(Math.random() * 80) + "%";
    const randomLeft = Math.floor(Math.random() * 80) + "%";

    setNoPosition({
      top: randomTop,
      left: randomLeft,
    });
  };

  /* YES click */
  const handleYes = () => {
    audioRef.current.play();
    setAccepted(true);
    launchConfetti();
  };

  /* Confetti */
  const launchConfetti = () => {
    import("https://cdn.skypack.dev/canvas-confetti").then((confetti) => {
      confetti.default({
        particleCount: 200,
        spread: 100,
        origin: { y: 0.6 },
      });
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-300 via-rose-300 to-red-400 relative overflow-hidden">
      {/* Background Hearts */}
      <div className="absolute inset-0 opacity-30 animate-pulse bg-[radial-gradient(circle_at_20%_20%,#fff_2px,transparent_3px),radial-gradient(circle_at_80%_40%,#fff_2px,transparent_3px),radial-gradient(circle_at_50%_80%,#fff_2px,transparent_3px)] bg-[length:60px_60px]"></div>

      {/* Music */}
      <audio ref={audioRef} loop>
        <source
          src="https://www.bensound.com/bensound-music/bensound-love.mp3"
          type="audio/mpeg"
        />
      </audio>

      {!accepted ? (
        <div className="bg-white/90 backdrop-blur-xl p-10 rounded-3xl shadow-2xl text-center max-w-md relative">
          <h1 className="text-4xl font-extrabold text-pink-600 mb-6 min-h-[3rem]">
            {text}
          </h1>

          <p className="text-gray-600 mb-8">
            I promise smiles, love, and unlimited chocolates 🍫💖
          </p>

          <div className="relative h-32">
            {/* YES */}
            <button
              onClick={handleYes}
              className="px-10 py-4 bg-pink-500 text-white text-xl font-semibold rounded-full shadow-lg hover:bg-pink-600 transition-transform hover:scale-110 animate-bounce"
            >
              Yes 💕
            </button>

            {/* NO */}
            <button
              onMouseEnter={moveNoButton}
              onTouchStart={moveNoButton}
              style={{
                position: "absolute",
                top: noPosition.top,
                left: noPosition.left,
              }}
              className="px-10 py-4 bg-gray-300 text-gray-700 text-xl font-semibold rounded-full shadow-md transition-all duration-300 cursor-not-allowed"
            >
              No 🙈
            </button>
          </div>
        </div>
      ) : (
        /* Success Screen */
        <div className="bg-white/90 backdrop-blur-xl p-12 rounded-3xl shadow-2xl text-center animate-fadeIn">
          <h1 className="text-5xl font-extrabold text-pink-600 mb-4">
            Yayyy!! 💖🎉
          </h1>
          <p className="text-xl text-gray-700 mb-6">
            You just made my day the best one ever 🥹❤️
          </p>
          <p className="text-lg text-pink-500">Happy Valentine’s Day 🌹</p>
        </div>
      )}
    </div>
  );
}
