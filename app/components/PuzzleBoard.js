"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const LEVELS = {
  easy: { size: 3, image: "/images/easy.jpg" },
  medium: { size: 4, image: "/images/medium.jpg" },
  hard: { size: 5, image: "/images/hard.jpg" },
};

function shuffle(array) {
  return [...array].sort(() => Math.random() - 0.5);
}

function createPieces(size, image) {
  const pieces = [];
  for (let i = 0; i < size * size; i++) {
    pieces.push({
      id: i,
      correct: i,
      bgPos: `${(i % size) * (100 / (size - 1))}% ${
        Math.floor(i / size) * (100 / (size - 1))
      }%`,
      image,
    });
  }
  return shuffle(pieces);
}

export default function PuzzleBoard() {
  const [level, setLevel] = useState("easy");
  const [pieces, setPieces] = useState([]);
  const [dragIndex, setDragIndex] = useState(null);
  const [completed, setCompleted] = useState(false);

  const { size, image } = LEVELS[level];

  useEffect(() => {
    setPieces(createPieces(size, image));
    setCompleted(false);
  }, [level]);

  const handleDrop = (index) => {
    if (dragIndex === null || dragIndex === index) return;

    const newPieces = [...pieces];

    // swap correcto
    const temp = newPieces[dragIndex];
    newPieces[dragIndex] = newPieces[index];
    newPieces[index] = temp;

    setPieces(newPieces);
    setDragIndex(null);

    const isComplete = newPieces.every((p, i) => p.correct === i);
    if (isComplete) setCompleted(true);
  };

  return (
    <div className="w-full max-w-md p-4 text-white">
      <h1 className="text-3xl font-bold text-center mb-4">
        🧩 Fridi Game
      </h1>

      {/* NIVELES */}
      <div className="flex justify-center gap-2 mb-4">
        {Object.keys(LEVELS).map((lvl) => (
          <button
            key={lvl}
            onClick={() => setLevel(lvl)}
            className={`px-3 py-1 rounded-xl text-sm backdrop-blur-md transition ${
              level === lvl
                ? "bg-white text-black"
                : "bg-white/20 hover:bg-white/30"
            }`}
            
          >
            {lvl}
          </button>
        ))}
      </div>

      {/* TABLERO */}
      <div
        className="grid gap-1 rounded-xl overflow-hidden shadow-2xl"
        style={{
          gridTemplateColumns: `repeat(${size}, 1fr)`,
        }}
      >
        {pieces.map((piece, index) => (
          <motion.div
            key={piece.id + "-" + index}
            draggable
            onDragStart={(e) => {
              setDragIndex(index);

              // ❌ elimina imagen fantasma
              const img = new Image();
              img.src =
                "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0nMCcgaGVpZ2h0PScwJy8+";
              e.dataTransfer.setDragImage(img, 0, 0);
            }}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => handleDrop(index)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`aspect-square rounded-lg cursor-grab active:cursor-grabbing transition ${
              dragIndex === index ? "opacity-50 scale-95" : ""
            }`}
            style={{
              backgroundImage: `url(${piece.image})`,
              backgroundSize: `${size * 100}% ${size * 100}%`,
              backgroundPosition: piece.bgPos,
            }}
          />
        ))}
      </div>

      {/* COMPLETADO */}
      {completed && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-4 text-center text-xl font-bold"
        >
          🎉 ¡Completado!
        </motion.div>
      )}
    </div>
  );
}