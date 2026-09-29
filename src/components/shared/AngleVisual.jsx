import React from 'react';
import { describeArc, polarToCartesian, classify } from '../../utils/angleMath.js';

/**
 * AngleVisual — Inline SVG Diagram for AngleQuest
 * Types: 'single', 'protractor', 'verticalPair', 'straightLine', 'pointRadial', 'composite'
 */
export function AngleVisual({ type = 'single', data = {}, compact = false, className = '' }) {
  const size = data.size || (compact ? 165 : 280);
  const cx = size / 2;
  const cy = size / 2;
  const baseRadius = Math.round(size * 0.36);

  // Color mapping based on angle type
  const getArcColor = (deg) => {
    const cls = classify(deg);
    switch (cls) {
      case 'acute': return '#38bdf8';    // cyan
      case 'right': return '#4ade80';    // emerald
      case 'obtuse': return '#facc15';   // amber
      case 'straight': return '#a855f7'; // purple
      case 'reflex': return '#f43f5e';   // rose
      default: return '#38bdf8';
    }
  };

  /* ---------------- 1. SINGLE ANGLE ---------------- */
  if (type === 'single') {
    const deg = Math.max(1, Math.min(359, data.deg || 45));
    const arcColor = data.color || getArcColor(deg);
    const label = data.label !== undefined ? data.label : `${Math.round(deg)}°`;
    const arcRadius = baseRadius * 0.45;
    const arcPath = describeArc(cx, cy, arcRadius, 0, deg);
    const ray2 = polarToCartesian(cx, cy, baseRadius, deg);

    // Label position along bisector
    const midAngle = deg / 2;
    const labelDist = baseRadius * (deg > 180 ? 0.75 : 0.68);
    const labelPos = polarToCartesian(cx, cy, labelDist, midAngle);

    return (
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className={`overflow-visible select-none ${className}`}
      >
        <defs>
          <radialGradient id={`arcGlow-${deg}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={arcColor} stopOpacity="0.4" />
            <stop offset="100%" stopColor={arcColor} stopOpacity="0.05" />
          </radialGradient>
        </defs>

        {/* Center vertex point */}
        <circle cx={cx} cy={cy} r={compact ? 5 : 6} fill="#facc15" className="shadow-md" />

        {/* Base horizontal ray (0°) */}
        <line
          x1={cx}
          y1={cy}
          x2={cx + baseRadius * 1.15}
          y2={cy}
          stroke="#cbd5e1"
          strokeWidth={compact ? 3.5 : 4}
          strokeLinecap="round"
        />
        {/* Base Ray Arrowhead */}
        <polygon
          points={`${cx + baseRadius * 1.15},${cy - 5} ${cx + baseRadius * 1.25},${cy} ${cx + baseRadius * 1.15},${cy + 5}`}
          fill="#cbd5e1"
        />

        {/* Moving ray (deg) */}
        <line
          x1={cx}
          y1={cy}
          x2={ray2.x}
          y2={ray2.y}
          stroke="#f8fafc"
          strokeWidth={compact ? 3.5 : 4}
          strokeLinecap="round"
        />
        <circle cx={ray2.x} cy={ray2.y} r={compact ? 4 : 5} fill="#f8fafc" />

        {/* Arc Sector Fill & Stroke */}
        {deg === 90 ? (
          // Right angle square indicator
          <path
            d={`M ${cx + (compact ? 18 : 22)} ${cy} L ${cx + (compact ? 18 : 22)} ${cy - (compact ? 18 : 22)} L ${cx} ${cy - (compact ? 18 : 22)}`}
            fill="none"
            stroke="#4ade80"
            strokeWidth={compact ? 3 : 3.5}
          />
        ) : (
          <path
            d={arcPath}
            fill="none"
            stroke={arcColor}
            strokeWidth={compact ? 3.5 : 4}
            strokeLinecap="round"
          />
        )}

        {/* Degree / Variable Label */}
        <text
          x={labelPos.x}
          y={labelPos.y}
          textAnchor="middle"
          dominantBaseline="central"
          fill="#ffffff"
          className="font-display font-900"
          fontSize={compact ? 15 : 18}
          style={{ textShadow: '0 2px 8px rgba(0,0,0,0.9)' }}
        >
          {label}
        </text>

        {/* Classification Chip (optional) */}
        {data.showClassification && (
          <text
            x={cx}
            y={size - 10}
            textAnchor="middle"
            fill={arcColor}
            className="font-display font-800"
            fontSize={compact ? 12 : 14}
          >
            {classify(deg).toUpperCase()} ANGLE
          </text>
        )}
      </svg>
    );
  }

  /* ---------------- 2. PROTRACTOR VIEW ---------------- */
  if (type === 'protractor') {
    const deg = Math.max(0, Math.min(180, data.deg || 50));
    const prRadius = compact ? 85 : 115;
    const pcy = cy + 20; // slightly shift down
    const rayEnd = polarToCartesian(cx, pcy, prRadius + 12, deg);

    // Generate protractor ticks every 10 degrees
    const ticks = [];
    for (let a = 0; a <= 180; a += 10) {
      const isMajor = a % 30 === 0;
      const is90 = a === 90;
      const pOuter = polarToCartesian(cx, pcy, prRadius, a);
      const pInner = polarToCartesian(cx, pcy, prRadius - (isMajor ? 12 : 7), a);
      const pLabelInner = polarToCartesian(cx, pcy, prRadius - 22, a);

      ticks.push(
        <g key={a}>
          <line
            x1={pInner.x}
            y1={pInner.y}
            x2={pOuter.x}
            y2={pOuter.y}
            stroke={is90 ? '#4ade80' : 'rgba(255,255,255,0.45)'}
            strokeWidth={isMajor ? 2 : 1}
          />
          {/* Inner scale label (0° at right, counter-clockwise) */}
          {isMajor && (
            <text
              x={pLabelInner.x}
              y={pLabelInner.y}
              fontSize={compact ? 7 : 9}
              textAnchor="middle"
              dominantBaseline="central"
              fill={a === deg ? '#facc15' : 'rgba(203,213,225,0.8)'}
              className="font-display font-700"
            >
              {a}
            </text>
          )}
        </g>
      );
    }

    return (
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className={`overflow-visible select-none ${className}`}
      >
        {/* Semicircular protractor body */}
        <path
          d={`M ${cx - prRadius} ${pcy} A ${prRadius} ${prRadius} 0 0 1 ${cx + prRadius} ${pcy} Z`}
          fill="rgba(30, 20, 60, 0.75)"
          stroke="rgba(255, 255, 255, 0.35)"
          strokeWidth="2"
        />

        {/* Center cutout semicircle */}
        <path
          d={`M ${cx - 24} ${pcy} A 24 24 0 0 1 ${cx + 24} ${pcy} Z`}
          fill="rgba(12, 4, 36, 0.95)"
          stroke="rgba(255, 255, 255, 0.25)"
          strokeWidth="1.5"
        />

        {/* Ticks & Numbers */}
        {ticks}

        {/* Baseline line */}
        <line
          x1={cx - prRadius}
          y1={pcy}
          x2={cx + prRadius}
          y2={pcy}
          stroke="#94a3b8"
          strokeWidth="2"
        />

        {/* Vertex Origin */}
        <circle cx={cx} cy={pcy} r="4" fill="#facc15" />

        {/* Angle ray */}
        <line
          x1={cx}
          y1={pcy}
          x2={rayEnd.x}
          y2={rayEnd.y}
          stroke="#f43f5e"
          strokeWidth={compact ? 3 : 4}
          strokeLinecap="round"
        />
        <circle cx={rayEnd.x} cy={rayEnd.y} r="4" fill="#f43f5e" />

        {/* Inner arc indicator */}
        <path
          d={describeArc(cx, pcy, 35, 0, deg)}
          fill="none"
          stroke="#facc15"
          strokeWidth="2.5"
        />

        {/* Target reading prompt indicator */}
        <text
          x={cx}
          y={size - 12}
          textAnchor="middle"
          fill="#38bdf8"
          className="font-display font-800"
          fontSize={compact ? 11 : 13}
        >
          {data.hint || "Read from right baseline (0° →)"}
        </text>
      </svg>
    );
  }

  /* ---------------- 3. VERTICALLY OPPOSITE PAIR ---------------- */
  if (type === 'verticalPair') {
    const acuteAngle = data.acuteAngle || 65;
    const obtuseAngle = 180 - acuteAngle;
    const r = baseRadius * 1.1;

    // Line 1: tilted at acuteAngle/2
    const p1 = polarToCartesian(cx, cy, r, acuteAngle / 2);
    const p2 = polarToCartesian(cx, cy, r, acuteAngle / 2 + 180);

    // Line 2: tilted at -acuteAngle/2
    const p3 = polarToCartesian(cx, cy, r, -acuteAngle / 2);
    const p4 = polarToCartesian(cx, cy, r, -acuteAngle / 2 + 180);

    // Angle labels
    const labelTop = data.topLabel || `${acuteAngle}°`;
    const labelBottom = data.bottomLabel || (data.target === 'bottom' ? 'x°' : `${acuteAngle}°`);
    const labelLeft = data.leftLabel || (data.target === 'left' ? 'y°' : `${obtuseAngle}°`);
    const labelRight = data.rightLabel || (data.target === 'right' ? 'z°' : `${obtuseAngle}°`);

    return (
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className={`overflow-visible select-none ${className}`}
      >
        {/* Full crossing lines */}
        <line x1={p2.x} y1={p2.y} x2={p1.x} y2={p1.y} stroke="#e2e8f0" strokeWidth="3" strokeLinecap="round" />
        <line x1={p4.x} y1={p4.y} x2={p3.x} y2={p3.y} stroke="#e2e8f0" strokeWidth="3" strokeLinecap="round" />

        {/* Central Vertex */}
        <circle cx={cx} cy={cy} r="4" fill="#facc15" />

        {/* Opposite arc pairs (Top & Bottom = Cyan) */}
        <path d={describeArc(cx, cy, 32, -acuteAngle / 2 + 180, acuteAngle / 2)} fill="none" stroke="#38bdf8" strokeWidth="2.5" />
        <path d={describeArc(cx, cy, 32, -acuteAngle / 2, acuteAngle / 2 + 180)} fill="none" stroke="#38bdf8" strokeWidth="2.5" />

        {/* Left & Right Arc Pairs = Purple */}
        <path d={describeArc(cx, cy, 38, acuteAngle / 2, -acuteAngle / 2 + 180)} fill="none" stroke="#c084fc" strokeWidth="2.5" />
        <path d={describeArc(cx, cy, 38, acuteAngle / 2 + 180, -acuteAngle / 2)} fill="none" stroke="#c084fc" strokeWidth="2.5" />

        {/* Labels */}
        <text x={cx} y={cy - 45} textAnchor="middle" fill="#38bdf8" className="font-display font-900" fontSize={compact ? 13 : 16}>
          {labelTop}
        </text>
        <text x={cx} y={cy + 52} textAnchor="middle" fill="#38bdf8" className="font-display font-900" fontSize={compact ? 13 : 16}>
          {labelBottom}
        </text>
        <text x={cx - 52} y={cy + 4} textAnchor="middle" fill="#c084fc" className="font-display font-900" fontSize={compact ? 13 : 16}>
          {labelLeft}
        </text>
        <text x={cx + 52} y={cy + 4} textAnchor="middle" fill="#c084fc" className="font-display font-900" fontSize={compact ? 13 : 16}>
          {labelRight}
        </text>
      </svg>
    );
  }

  /* ---------------- 4. STRAIGHT LINE SUM ---------------- */
  if (type === 'straightLine') {
    const angle1 = data.angle1 || 118;
    const angle2 = 180 - angle1;
    const label1 = data.label1 || `${angle1}°`;
    const label2 = data.label2 || 'x°';
    const r = baseRadius * 1.05;

    const pDiv = polarToCartesian(cx, cy, r, angle1);

    return (
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className={`overflow-visible select-none ${className}`}
      >
        {/* Horizontal straight line */}
        <line x1={cx - r * 1.1} y1={cy} x2={cx + r * 1.1} y2={cy} stroke="#cbd5e1" strokeWidth="3.5" strokeLinecap="round" />

        {/* Vertex point */}
        <circle cx={cx} cy={cy} r="4" fill="#facc15" />

        {/* Dividing ray */}
        <line x1={cx} y1={cy} x2={pDiv.x} y2={pDiv.y} stroke="#f8fafc" strokeWidth="3" strokeLinecap="round" />
        <circle cx={pDiv.x} cy={pDiv.y} r="3.5" fill="#f8fafc" />

        {/* Right angle 1 arc (0° to angle1) */}
        <path d={describeArc(cx, cy, 36, 0, angle1)} fill="none" stroke="#facc15" strokeWidth="3" />

        {/* Left angle 2 arc (angle1 to 180°) */}
        <path d={describeArc(cx, cy, 46, angle1, 180)} fill="none" stroke="#38bdf8" strokeWidth="3" />

        {/* Labels */}
        {(() => {
          const pos1 = polarToCartesian(cx, cy, 58, angle1 / 2);
          const pos2 = polarToCartesian(cx, cy, 68, angle1 + angle2 / 2);
          return (
            <>
              <text x={pos1.x} y={pos1.y} textAnchor="middle" fill="#facc15" className="font-display font-900" fontSize={compact ? 13 : 16}>
                {label1}
              </text>
              <text x={pos2.x} y={pos2.y} textAnchor="middle" fill="#38bdf8" className="font-display font-900" fontSize={compact ? 13 : 16}>
                {label2}
              </text>
            </>
          );
        })()}

        {/* Bottom straight line indicator */}
        <text x={cx} y={cy + 25} textAnchor="middle" fill="#94a3b8" className="font-display font-700" fontSize={compact ? 10 : 12}>
          Straight Line (Sum = 180°)
        </text>
      </svg>
    );
  }

  /* ---------------- 5. POINT RADIAL (SUM = 360°) ---------------- */
  if (type === 'pointRadial') {
    const angles = data.angles || [110, 85, 75, 90];
    const labels = data.labels || [`${angles[0]}°`, `${angles[1]}°`, `${angles[2]}°`, 'x°'];
    const r = baseRadius;
    const colors = ['#38bdf8', '#facc15', '#4ade80', '#f43f5e', '#a855f7'];

    let currAngle = 0;
    const elements = [];

    angles.forEach((ang, idx) => {
      const nextAngle = currAngle + ang;
      const rayPt = polarToCartesian(cx, cy, r, currAngle);
      const arcPath = describeArc(cx, cy, 28 + (idx % 2) * 8, currAngle, nextAngle);
      const midA = currAngle + ang / 2;
      const labelPos = polarToCartesian(cx, cy, r * 0.65, midA);

      elements.push(
        <g key={idx}>
          {/* Ray */}
          <line x1={cx} y1={cy} x2={rayPt.x} y2={rayPt.y} stroke="#e2e8f0" strokeWidth="2.5" />
          {/* Arc */}
          <path d={arcPath} fill="none" stroke={colors[idx % colors.length]} strokeWidth="2.5" />
          {/* Label */}
          <text
            x={labelPos.x}
            y={labelPos.y}
            textAnchor="middle"
            dominantBaseline="central"
            fill={colors[idx % colors.length]}
            className="font-display font-900"
            fontSize={compact ? 12 : 14}
          >
            {labels[idx] || `${ang}°`}
          </text>
        </g>
      );
      currAngle = nextAngle;
    });

    return (
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className={`overflow-visible select-none ${className}`}
      >
        <circle cx={cx} cy={cy} r="4" fill="#facc15" />
        {elements}
        <text x={cx} y={size - 8} textAnchor="middle" fill="#94a3b8" className="font-display font-700" fontSize={compact ? 10 : 12}>
          Angles at a Point (Sum = 360°)
        </text>
      </svg>
    );
  }

  /* ---------------- 6. COMPOSITE DIAGRAM ---------------- */
  if (type === 'composite') {
    // Two crossing lines + one extra strut ray from vertex
    const r = baseRadius * 1.05;
    const p1 = polarToCartesian(cx, cy, r, 30);
    const p2 = polarToCartesian(cx, cy, r, 210);
    const p3 = polarToCartesian(cx, cy, r, 150);
    const p4 = polarToCartesian(cx, cy, r, 330);
    const pStrut = polarToCartesian(cx, cy, r, 90);

    const l1 = data.l1 || '72°';
    const l2 = data.l2 || 'x°';
    const l3 = data.l3 || 'y°';

    return (
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className={`overflow-visible select-none ${className}`}
      >
        {/* Main Crossing Lines */}
        <line x1={p2.x} y1={p2.y} x2={p1.x} y2={p1.y} stroke="#cbd5e1" strokeWidth="3" />
        <line x1={p4.x} y1={p4.y} x2={p3.x} y2={p3.y} stroke="#cbd5e1" strokeWidth="3" />

        {/* Extra Strut Ray */}
        <line x1={cx} y1={cy} x2={pStrut.x} y2={pStrut.y} stroke="#38bdf8" strokeWidth="3" strokeDasharray="4 2" />
        <circle cx={cx} cy={cy} r="4" fill="#facc15" />

        {/* Shaded arcs */}
        <path d={describeArc(cx, cy, 32, 30, 90)} fill="none" stroke="#facc15" strokeWidth="2.5" />
        <path d={describeArc(cx, cy, 32, 90, 150)} fill="none" stroke="#4ade80" strokeWidth="2.5" />
        <path d={describeArc(cx, cy, 32, 210, 330)} fill="none" stroke="#f43f5e" strokeWidth="2.5" />

        {/* Labels */}
        <text x={cx + 30} y={cy - 35} fill="#facc15" className="font-display font-900" fontSize={compact ? 12 : 14}>{l1}</text>
        <text x={cx - 38} y={cy - 35} fill="#4ade80" className="font-display font-900" fontSize={compact ? 12 : 14}>{l2}</text>
        <text x={cx} y={cy + 42} textAnchor="middle" fill="#f43f5e" className="font-display font-900" fontSize={compact ? 12 : 14}>{l3}</text>
      </svg>
    );
  }

  return null;
}
