"use client";
import PuzzleBoard from "./components/PuzzleBoard";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-700">
      <PuzzleBoard />
    </main>
  );
}