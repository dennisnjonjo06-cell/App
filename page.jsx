"use client";

import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";

const moves = {
  center: [0, 0, 0],
  forward: [0, 0, -2],
  backward: [0, 0, 2],
  left: [-2, 0, 0],
  right: [2, 0, 0],
  "angle-left": [-1.5, 0, -1.5],
  "angle-right": [1.5, 0, -1.5],
};

const drills = [
  {
    name: "Base Control",
    pattern: ["center", "forward", "center", "backward", "center"],
    focus: "Stay balanced and return to stance.",
  },
  {
    name: "Lateral Movement",
    pattern: ["center", "left", "center", "right", "center"],
    focus: "Control side movement without breaking stance.",
  },
  {
    name: "Angle Entry",
    pattern: ["center", "forward", "angle-left", "center"],
    focus: "Enter straight, exit on angle.",
  },
];

// 🥊 Fighter
function Fighter({ position }) {
  return (
    <mesh position={position}>
      <sphereGeometry args={[0.3, 32, 32]} />
      <meshStandardMaterial color="#22c55e" />
    </mesh>
  );
}

// 🏟 Ring floor
function Ring() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]}>
      <planeGeometry args={[10, 10]} />
      <meshStandardMaterial color="#111" />
    </mesh>
  );
}

// 🧱 Boundary cage
function Boundary() {
  return (
    <mesh>
      <boxGeometry args={[6, 0.2, 6]} />
      <meshStandardMaterial wireframe color="#444" />
    </mesh>
  );
}

export default function MMAFootwork3D() {
  const [drillIndex, setDrillIndex] = useState(0);
  const [step, setStep] = useState(0);

  const drill = drills[drillIndex];
  const moveKey = drill.pattern[step];
  const position = moves[moveKey];

  const nextStep = () => {
    setStep((s) => (s + 1) % drill.pattern.length);
  };

  const nextDrill = () => {
    setDrillIndex((d) => (d + 1) % drills.length);
    setStep(0);
  };

  return (
    <div className="w-full h-screen bg-black text-white flex flex-col">

      {/* HEADER */}
      <div className="p-4 text-center">
        <h1 className="text-2xl font-bold">🥋 MMA 3D Ring Simulator</h1>
        <p className="text-sm text-zinc-400">{drill.name}</p>
        <p className="text-xs text-zinc-500">{drill.focus}</p>
      </div>

      {/* 3D ARENA */}
      <div className="flex-1">
        <Canvas camera={{ position: [4, 4, 6], fov: 50 }}>

          {/* LIGHTS */}
          <ambientLight intensity={0.5} />
          <directionalLight position={[5, 5, 5]} intensity={1} />

          {/* RING */}
          <Ring />
          <Boundary />

          {/* FIGHTER */}
          <Fighter position={position} />

          {/* CONTROLS */}
          <OrbitControls enablePan={false} />
          <Environment preset="city" />
        </Canvas>
      </div>

      {/* UI CONTROLS */}
      <div className="p-4 flex gap-3 justify-center">
        <button
          onClick={nextStep}
          className="px-4 py-2 bg-green-500 text-black rounded-xl"
        >
          Next Move
        </button>

        <button
          onClick={nextDrill}
          className="px-4 py-2 bg-blue-500 text-black rounded-xl"
        >
          Next Drill
        </button>
      </div>
    </div>
  );
}
