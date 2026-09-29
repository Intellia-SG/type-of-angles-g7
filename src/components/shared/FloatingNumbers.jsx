import React from 'react';

/**
 * FloatingSymbols — Geometric & Angle Symbols Floating Background
 */
export function FloatingSymbols() {
  const symbols = [
    { text: "∠ABC", top: "10%", left: "7%", size: "36px" },
    { text: "90° ∟", top: "22%", left: "84%", size: "38px" },
    { text: "x + y = 180°", top: "70%", left: "10%", size: "26px" },
    { text: "360°", top: "78%", left: "78%", size: "48px" },
    { text: "θ", top: "42%", left: "93%", size: "32px" },
    { text: "acute < 90°", top: "16%", left: "46%", size: "24px" },
    { text: "vertically opposite", top: "60%", left: "52%", size: "22px" },
    { text: "reflex > 180°", top: "86%", left: "36%", size: "26px" },
    { text: "📐", top: "35%", left: "5%", size: "40px" },
    { text: "180°", top: "50%", left: "18%", size: "34px" }
  ];

  return (
    <div className="floating-bg-container">
      {symbols.map((s, idx) => (
        <span
          key={idx}
          className="floating-bg-item"
          style={{
            top: s.top,
            left: s.left,
            fontSize: s.size,
            animationDelay: `${idx * 2.2}s`
          }}
        >
          {s.text}
        </span>
      ))}
    </div>
  );
}

// Named alias matching reference
export const BgSymbols = FloatingSymbols;
