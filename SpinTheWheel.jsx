import React, { useState } from 'react';
import { DollarSign, Skull } from 'lucide-react';

export default function SpinTheWheel() {
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [result, setResult] = useState(null);

  const segments = [
    { label: '$100', value: 100, color: '#10b981' },
    { label: '$500', value: 500, color: '#3b82f6' },
    { label: '$1,000', value: 1000, color: '#8b5cf6' },
    { label: 'DEATH', value: 'death', color: '#000000' },
    { label: '$2,500', value: 2500, color: '#f59e0b' },
    { label: '$5,000', value: 5000, color: '#ec4899' },
    { label: '$10,000', value: 10000, color: '#ef4444' }
  ];

  const spinWheel = () => {
    if (isSpinning) return;

    setIsSpinning(true);
    setResult(null);

    const spins = 5 + Math.random() * 5;
    const extraDegrees = Math.random() * 360;
    const totalRotation = rotation + (spins * 360) + extraDegrees;

    setRotation(totalRotation);

    setTimeout(() => {
      const normalizedRotation = totalRotation % 360;
      const segmentAngle = 360 / segments.length;
      const adjustedRotation = (360 - normalizedRotation + 90) % 360;
      const segmentIndex = Math.floor(adjustedRotation / segmentAngle);
      
      setResult(segments[segmentIndex]);
      setIsSpinning(false);
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-black flex items-center justify-center p-8">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-white mb-4 drop-shadow-lg">
          💀 SPIN THE WHEEL 💰
        </h1>
        <p className="text-xl text-gray-300 mb-8">
          Will you win big or face DEATH?
        </p>

        <div className="relative inline-block mb-8">
          {/* Pointer */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4 z-20">
            <div className="w-0 h-0 border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent border-t-[40px] border-t-yellow-400 drop-shadow-lg" />
          </div>

          {/* Wheel */}
          <div className="relative w-96 h-96">
            <svg
              viewBox="0 0 200 200"
              className="w-full h-full transition-transform duration-[4000ms] ease-out"
              style={{ transform: `rotate(${rotation}deg)` }}
            >
              {segments.map((segment, index) => {
                const angle = (360 / segments.length) * index;
                const nextAngle = (360 / segments.length) * (index + 1);
                const startRad = (angle * Math.PI) / 180;
                const endRad = (nextAngle * Math.PI) / 180;
                
                const x1 = 100 + 95 * Math.cos(startRad);
                const y1 = 100 + 95 * Math.sin(startRad);
                const x2 = 100 + 95 * Math.cos(endRad);
                const y2 = 100 + 95 * Math.sin(endRad);

                const midAngle = (angle + nextAngle) / 2;
                const textX = 100 + 65 * Math.cos((midAngle * Math.PI) / 180);
                const textY = 100 + 65 * Math.sin((midAngle * Math.PI) / 180);

                return (
                  <g key={index}>
                    <path
                      d={`M 100 100 L ${x1} ${y1} A 95 95 0 0 1 ${x2} ${y2} Z`}
                      fill={segment.color}
                      stroke="#fff"
                      strokeWidth="2"
                    />
                    <text
                      x={textX}
                      y={textY}
                      fill="white"
                      fontSize="12"
                      fontWeight="bold"
                      textAnchor="middle"
                      dominantBaseline="middle"
                      transform={`rotate(${midAngle + 90}, ${textX}, ${textY})`}
                    >
                      {segment.label}
                    </text>
                  </g>
                );
              })}
              
              {/* Center circle */}
              <circle cx="100" cy="100" r="15" fill="#fbbf24" stroke="#fff" strokeWidth="3" />
            </svg>
          </div>
        </div>

        <div className="mb-8">
          <button
            onClick={spinWheel}
            disabled={isSpinning}
            className={`px-12 py-4 text-2xl font-bold rounded-full transition-all transform hover:scale-105 ${
              isSpinning
                ? 'bg-gray-600 cursor-not-allowed'
                : 'bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 shadow-lg'
            } text-white`}
          >
            {isSpinning ? 'SPINNING...' : 'SPIN NOW!'}
          </button>
        </div>

        {result && (
          <div className={`p-8 rounded-lg ${result.value === 'death' ? 'bg-black border-4 border-red-600' : 'bg-green-600'} shadow-2xl inline-block animate-pulse`}>
            {result.value === 'death' ? (
              <>
                <Skull className="w-20 h-20 mx-auto mb-4 text-red-500" />
                <h2 className="text-4xl font-bold text-white mb-2">💀 DEATH 💀</h2>
                <p className="text-xl text-red-300">Game Over!</p>
              </>
            ) : (
              <>
                <DollarSign className="w-20 h-20 mx-auto mb-4 text-yellow-300" />
                <h2 className="text-5xl font-bold text-white mb-2">🎉 YOU WIN! 🎉</h2>
                <p className="text-6xl font-bold text-yellow-300">{result.label}</p>
              </>
            )}
          </div>
        )}

        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
          {segments.map((segment, index) => (
            <div
              key={index}
              className="p-3 rounded-lg text-white font-semibold"
              style={{ backgroundColor: segment.color }}
            >
              {segment.label}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
