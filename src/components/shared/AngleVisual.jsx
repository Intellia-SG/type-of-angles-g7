import React from 'react';
import { describeArc, polarToCartesian, classify } from '../../utils/angleMath.js';

/**
 * AngleVisual — Precision Inline SVG Diagram for AngleQuest
 * Types: 'single', 'protractor', 'verticalPair', 'straightLine', 'pointRadial', 'composite'
 */
export function AngleVisual({ type = 'single', data = {}, compact = false, className = '' }) {
  const size = data.size || (compact ? 170 : 280);
  const cx = size / 2;
  const cy = size / 2;
  const baseRadius = Math.round(size * 0.36);

  const getArcColor = (deg) => {
    const cls = classify(deg);
    switch (cls) {
      case 'acute': return '#38bdf8';
      case 'right': return '#4ade80';
      case 'obtuse': return '#facc15';
      case 'straight': return '#a855f7';
      case 'reflex': return '#f43f5e';
      default: return '#38bdf8';
    }
  };

  /* ---------------- 1. SINGLE ANGLE ---------------- */
  if (type === 'single') {
    const deg = Math.max(1, Math.min(359, data.deg || 45));
    const arcColor = data.color || getArcColor(deg);
    const label = data.label !== undefined ? data.label : `${Math.round(deg)}°`;
    const arcRadius = baseRadius * 0.46;
    const arcPath = describeArc(cx, cy, arcRadius, 0, deg);
    const ray2 = polarToCartesian(cx, cy, baseRadius, deg);

    // Build filled sector wedge so students clearly see interior vs reflex sweep
    const arcStart = polarToCartesian(cx, cy, arcRadius, 0);
    const arcEnd = polarToCartesian(cx, cy, arcRadius, deg);
    const largeArc = deg > 180 ? 1 : 0;
    const wedgePath = `M ${cx} ${cy} L ${arcStart.x} ${arcStart.y} A ${arcRadius} ${arcRadius} 0 ${largeArc} 0 ${arcEnd.x} ${arcEnd.y} Z`;

    const midAngle = deg / 2;
    const labelDist = baseRadius * (deg > 180 ? 0.72 : 0.7);
    const rawLabelPos = polarToCartesian(cx, cy, labelDist, midAngle);
    const safeX = Math.max(24, Math.min(size - 24, rawLabelPos.x));
    const safeY = Math.max(20, Math.min(size - 22, rawLabelPos.y));

    const sqSize = compact ? 16 : 22;

    return (
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className={`overflow-visible select-none ${className}`}
      >
        {/* Subtle angle sector fill */}
        {deg !== 90 && (
          <path d={wedgePath} fill={arcColor} fillOpacity="0.16" />
        )}

        {/* Base horizontal ray (0°) */}
        <line
          x1={cx}
          y1={cy}
          x2={cx + baseRadius * 1.12}
          y2={cy}
          stroke="#cbd5e1"
          strokeWidth={compact ? 3.5 : 4}
          strokeLinecap="round"
        />
        <polygon
          points={`${cx + baseRadius * 1.12},${cy - 4.5} ${cx + baseRadius * 1.22},${cy} ${cx + baseRadius * 1.12},${cy + 4.5}`}
          fill="#cbd5e1"
        />

        {/* Moving ray */}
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

        {/* Center vertex */}
        <circle cx={cx} cy={cy} r={compact ? 4.5 : 6} fill="#facc15" />

        {/* Arc or Right Angle Square */}
        {deg === 90 ? (
          <path
            d={`M ${cx + sqSize} ${cy} L ${cx + sqSize} ${cy - sqSize} L ${cx} ${cy - sqSize}`}
            fill="rgba(74, 222, 128, 0.16)"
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

        {/* Label */}
        <text
          x={safeX}
          y={safeY}
          textAnchor="middle"
          dominantBaseline="central"
          fill="#ffffff"
          className="font-display font-900"
          fontSize={compact ? 14 : 18}
          style={{ textShadow: '0 2px 8px rgba(0,0,0,0.95)' }}
        >
          {label}
        </text>

        {data.showClassification && (
          <text
            x={cx}
            y={size - 8}
            textAnchor="middle"
            fill={arcColor}
            className="font-display font-800"
            fontSize={compact ? 11 : 13}
          >
            {classify(deg).toUpperCase()} ANGLE
          </text>
        )}
      </svg>
    );
  }

  /* ---------------- 2. DUAL-SCALE PROTRACTOR VIEW ---------------- */
  if (type === 'protractor') {
    const deg = Math.max(5, Math.min(175, data.deg || 50));
    const width = size * 1.35;
    const height = size;
    const pcx = width / 2;
    const prRadius = compact ? size * 0.56 : size * 0.48;
    const pcy = height * 0.78;
    const rayEnd = polarToCartesian(pcx, pcy, prRadius + 14, deg);

    const ticks = [];
    for (let a = 0; a <= 180; a += 5) {
      const isMajor10 = a % 10 === 0;
      const isMajor30 = a % 30 === 0;
      const is90 = a === 90;
      const pOuter = polarToCartesian(pcx, pcy, prRadius, a);
      const tickLen = isMajor30 ? 12 : isMajor10 ? 8 : 4.5;
      const pInner = polarToCartesian(pcx, pcy, prRadius - tickLen, a);

      // Inner scale: 0° at right -> 180° at left (matches counter-clockwise angle a)
      const pLabelInner = polarToCartesian(pcx, pcy, prRadius - 21, a);
      // Outer scale: 0° at left -> 180° at right (reads 180 - a)
      const pLabelOuter = polarToCartesian(pcx, pcy, prRadius + 10, a);

      ticks.push(
        <g key={a}>
          <line
            x1={pInner.x}
            y1={pInner.y}
            x2={pOuter.x}
            y2={pOuter.y}
            stroke={is90 ? '#4ade80' : isMajor10 ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.35)'}
            strokeWidth={isMajor30 ? 2 : isMajor10 ? 1.4 : 1}
          />
          {isMajor30 && (
            <>
              <text
                x={pLabelInner.x}
                y={pLabelInner.y}
                fontSize={compact ? 8.5 : 10.5}
                textAnchor="middle"
                dominantBaseline="central"
                fill={a === deg ? '#facc15' : '#38bdf8'}
                className="font-display font-900"
              >
                {a}
              </text>
              <text
                x={pLabelOuter.x}
                y={pLabelOuter.y}
                fontSize={compact ? 7 : 8.5}
                textAnchor="middle"
                dominantBaseline="central"
                fill="rgba(148,163,184,0.65)"
                className="font-display font-700"
              >
                {180 - a}
              </text>
            </>
          )}
        </g>
      );
    }

    return (
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className={`overflow-visible select-none ${className}`}
      >
        {/* Semicircular protractor body */}
        <path
          d={`M ${pcx - prRadius} ${pcy} A ${prRadius} ${prRadius} 0 0 1 ${pcx + prRadius} ${pcy} Z`}
          fill="rgba(30, 20, 60, 0.8)"
          stroke="rgba(56, 189, 248, 0.45)"
          strokeWidth="2"
        />

        {/* Center cutout */}
        <path
          d={`M ${pcx - 18} ${pcy} A 18 18 0 0 1 ${pcx + 18} ${pcy} Z`}
          fill="rgba(12, 4, 36, 0.95)"
          stroke="rgba(255, 255, 255, 0.25)"
          strokeWidth="1.5"
        />

        {ticks}

        {/* Baseline line + highlighted 0° right ray */}
        <line
          x1={pcx - prRadius}
          y1={pcy}
          x2={pcx}
          y2={pcy}
          stroke="#64748b"
          strokeWidth="2"
        />
        <line
          x1={pcx}
          y1={pcy}
          x2={pcx + prRadius + 10}
          y2={pcy}
          stroke="#4ade80"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Target Angle Ray */}
        <line
          x1={pcx}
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
          d={describeArc(pcx, pcy, 28, 0, deg)}
          fill="none"
          stroke="#facc15"
          strokeWidth="2.5"
        />

        <circle cx={pcx} cy={pcy} r="4" fill="#facc15" />

        <text
          x={pcx}
          y={height - 6}
          textAnchor="middle"
          fill="#38bdf8"
          className="font-display font-800"
          fontSize={compact ? 10 : 12}
        >
          {data.hint || 'Read inner cyan scale from green 0° right baseline →'}
        </text>
      </svg>
    );
  }

  /* ---------------- 3. VERTICALLY OPPOSITE PAIR (EXACT GEOMETRY) ---------------- */
  if (type === 'verticalPair') {
    const topAngle = Math.max(25, Math.min(155, data.acuteAngle || 65));
    const sideAngle = 180 - topAngle;
    const r = baseRadius * 1.12;

    // Orient lines symmetrically about vertical axis (90° & 270°)
    // so TOP and BOTTOM sectors have exact angular span = topAngle!
    const a1 = 90 - topAngle / 2;
    const a2 = 90 + topAngle / 2;

    const p1 = polarToCartesian(cx, cy, r, a1);
    const p2 = polarToCartesian(cx, cy, r, a1 + 180);
    const p3 = polarToCartesian(cx, cy, r, a2);
    const p4 = polarToCartesian(cx, cy, r, a2 + 180);

    const labelTop = data.topLabel || `${topAngle}°`;
    const labelBottom = data.bottomLabel || (data.target === 'bottom' ? 'x°' : `${topAngle}°`);
    const labelLeft = data.leftLabel || (data.target === 'left' ? 'y°' : `${sideAngle}°`);
    const labelRight = data.rightLabel || (data.target === 'right' ? 'z°' : `${sideAngle}°`);

    const arcR = baseRadius * 0.42;
    const sideArcR = baseRadius * 0.48;
    const topBotDist = topAngle < 50 ? baseRadius * 0.84 : baseRadius * 0.68;
    const sideDist = sideAngle < 50 ? baseRadius * 0.84 : baseRadius * 0.72;

    const posTop = polarToCartesian(cx, cy, topBotDist, 90);
    const posBottom = polarToCartesian(cx, cy, topBotDist, 270);
    const posLeft = polarToCartesian(cx, cy, sideDist, 180);
    const posRight = polarToCartesian(cx, cy, sideDist, 0);

    return (
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className={`overflow-visible select-none ${className}`}
      >
        {/* Two straight crossing lines */}
        <line x1={p2.x} y1={p2.y} x2={p1.x} y2={p1.y} stroke="#e2e8f0" strokeWidth="3" strokeLinecap="round" />
        <line x1={p4.x} y1={p4.y} x2={p3.x} y2={p3.y} stroke="#e2e8f0" strokeWidth="3" strokeLinecap="round" />

        {/* Opposite Top & Bottom arcs (exact span = topAngle) */}
        <path d={describeArc(cx, cy, arcR, a1, a2)} fill="none" stroke="#38bdf8" strokeWidth="2.8" />
        <path d={describeArc(cx, cy, arcR, a1 + 180, a2 + 180)} fill="none" stroke="#38bdf8" strokeWidth="2.8" />

        {/* Opposite Left & Right arcs (exact span = 180 - topAngle) */}
        <path d={describeArc(cx, cy, sideArcR, a2, a1 + 180)} fill="none" stroke="#c084fc" strokeWidth="2.2" strokeDasharray="3 2" />
        <path d={describeArc(cx, cy, sideArcR, a2 + 180, a1 + 360)} fill="none" stroke="#c084fc" strokeWidth="2.2" strokeDasharray="3 2" />

        <circle cx={cx} cy={cy} r="4" fill="#facc15" />

        <text x={posTop.x} y={posTop.y} textAnchor="middle" dominantBaseline="central" fill="#38bdf8" className="font-display font-900" fontSize={compact ? 13 : 16}>
          {labelTop}
        </text>
        <text x={posBottom.x} y={posBottom.y} textAnchor="middle" dominantBaseline="central" fill="#facc15" className="font-display font-900" fontSize={compact ? 13 : 16}>
          {labelBottom}
        </text>
        <text x={posLeft.x} y={posLeft.y} textAnchor="middle" dominantBaseline="central" fill="#c084fc" className="font-display font-900" fontSize={compact ? 11 : 14}>
          {labelLeft}
        </text>
        <text x={posRight.x} y={posRight.y} textAnchor="middle" dominantBaseline="central" fill="#c084fc" className="font-display font-900" fontSize={compact ? 11 : 14}>
          {labelRight}
        </text>
      </svg>
    );
  }

  /* ---------------- 4. STRAIGHT LINE SUM (180°) ---------------- */
  if (type === 'straightLine') {
    const angle1 = Math.max(20, Math.min(160, data.angle1 || 118));
    const angle2 = 180 - angle1;
    const label1 = data.label1 || `${angle1}°`;
    const label2 = data.label2 || 'x°';
    const scy = size * 0.68;
    const r = baseRadius * 1.15;

    const pDiv = polarToCartesian(cx, scy, r, angle1);
    const bis1 = Math.max(22, Math.min(158, angle1 / 2));
    const bis2 = Math.max(22, Math.min(158, angle1 + angle2 / 2));
    const pos1 = polarToCartesian(cx, scy, r * 0.65, bis1);
    const pos2 = polarToCartesian(cx, scy, r * 0.72, bis2);

    return (
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className={`overflow-visible select-none ${className}`}
      >
        {/* Horizontal straight beam */}
        <line x1={cx - r * 1.12} y1={scy} x2={cx + r * 1.12} y2={scy} stroke="#cbd5e1" strokeWidth="3.5" strokeLinecap="round" />

        {/* Dividing ray */}
        <line x1={cx} y1={scy} x2={pDiv.x} y2={pDiv.y} stroke="#f8fafc" strokeWidth="3" strokeLinecap="round" />
        <circle cx={pDiv.x} cy={pDiv.y} r="3.5" fill="#f8fafc" />

        {/* Arcs */}
        <path d={describeArc(cx, scy, r * 0.36, 0, angle1)} fill="none" stroke="#facc15" strokeWidth="3" />
        <path d={describeArc(cx, scy, r * 0.48, angle1, 180)} fill="none" stroke="#38bdf8" strokeWidth="3" />

        <circle cx={cx} cy={scy} r="4" fill="#facc15" />

        <text x={pos1.x} y={pos1.y} textAnchor="middle" dominantBaseline="central" fill="#facc15" className="font-display font-900" fontSize={compact ? 13 : 16}>
          {label1}
        </text>
        <text x={pos2.x} y={pos2.y} textAnchor="middle" dominantBaseline="central" fill="#38bdf8" className="font-display font-900" fontSize={compact ? 13 : 16}>
          {label2}
        </text>

        <text x={cx} y={scy + 22} textAnchor="middle" fill="#94a3b8" className="font-display font-700" fontSize={compact ? 10 : 12}>
          Straight Line (Sum = 180°)
        </text>
      </svg>
    );
  }

  /* ---------------- 5. POINT RADIAL (SUM = 360°) ---------------- */
  if (type === 'pointRadial') {
    const angles = data.angles || [110, 85, 75, 90];
    const labels = data.labels || [`${angles[0]}°`, `${angles[1]}°`, `${angles[2]}°`, 'x°'];
    const pcy = size * 0.47;
    const r = baseRadius * 0.98;
    const colors = ['#38bdf8', '#facc15', '#4ade80', '#f43f5e', '#c084fc'];

    let currAngle = 0;
    const elements = [];

    angles.forEach((ang, idx) => {
      const nextAngle = currAngle + ang;
      const rayPt = polarToCartesian(cx, pcy, r, currAngle);
      const arcR = r * (idx % 2 === 0 ? 0.36 : 0.46);
      const arcPath = describeArc(cx, pcy, arcR, currAngle, nextAngle);
      const midA = currAngle + ang / 2;
      const labelPos = polarToCartesian(cx, pcy, r * 0.72, midA);

      elements.push(
        <g key={idx}>
          <line x1={cx} y1={pcy} x2={rayPt.x} y2={rayPt.y} stroke="#e2e8f0" strokeWidth="2.5" strokeLinecap="round" />
          <path d={arcPath} fill="none" stroke={colors[idx % colors.length]} strokeWidth="2.5" />
          <text
            x={labelPos.x}
            y={labelPos.y}
            textAnchor="middle"
            dominantBaseline="central"
            fill={colors[idx % colors.length]}
            className="font-display font-900"
            fontSize={compact ? 11.5 : 14}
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
        {elements}
        <circle cx={cx} cy={pcy} r="4" fill="#facc15" />
        <text x={cx} y={size - 5} textAnchor="middle" fill="#94a3b8" className="font-display font-700" fontSize={compact ? 9.5 : 11.5}>
          Angles at a Point (Sum = 360°)
        </text>
      </svg>
    );
  }

  /* ---------------- 6. COMPOSITE DIAGRAM (EXACT THETA GEOMETRY) ---------------- */
  if (type === 'composite') {
    const theta = Math.max(25, Math.min(80, data.theta || 55));
    const r = baseRadius * 1.1;

    // Horizontal straight walkway beam (0° - 180°)
    // Crossing diagonal cable (theta° - (180 + theta)°)
    const diagEnd1 = polarToCartesian(cx, cy, r, theta);
    const diagEnd2 = polarToCartesian(cx, cy, r, theta + 180);

    const l1 = data.l1 || `${theta}°`;
    const l2 = data.l2 || 'x°';
    const l3 = data.l3 || 'y°';

    const arcR = r * 0.4;
    const adjArcR = r * 0.48;

    const posTheta = polarToCartesian(cx, cy, r * 0.72, Math.max(18, theta / 2));
    const posOpposite = polarToCartesian(cx, cy, r * 0.72, 180 + Math.max(18, theta / 2));
    const posAdjacent = polarToCartesian(cx, cy, r * 0.72, theta + (180 - theta) / 2);

    return (
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className={`overflow-visible select-none ${className}`}
      >
        {/* Straight walkway beam */}
        <line x1={cx - r * 1.08} y1={cy} x2={cx + r * 1.08} y2={cy} stroke="#cbd5e1" strokeWidth="3.5" strokeLinecap="round" />

        {/* Crossing cable */}
        <line x1={diagEnd2.x} y1={diagEnd2.y} x2={diagEnd1.x} y2={diagEnd1.y} stroke="#f8fafc" strokeWidth="3" strokeLinecap="round" />

        {/* Known theta arc (0° to theta°) */}
        <path d={describeArc(cx, cy, arcR, 0, theta)} fill="none" stroke="#facc15" strokeWidth="3" />
        {/* Opposite angle x° arc (180° to 180+theta°) */}
        <path d={describeArc(cx, cy, arcR, 180, 180 + theta)} fill="none" stroke="#4ade80" strokeWidth="2.5" strokeDasharray="3 2" />
        {/* Adjacent straight-line angle y° arc (theta° to 180°) */}
        <path d={describeArc(cx, cy, adjArcR, theta, 180)} fill="none" stroke="#f43f5e" strokeWidth="3" />

        <circle cx={cx} cy={cy} r="4" fill="#facc15" />

        <text x={posTheta.x} y={posTheta.y} textAnchor="middle" dominantBaseline="central" fill="#facc15" className="font-display font-900" fontSize={compact ? 12.5 : 15}>
          {l1}
        </text>
        <text x={posOpposite.x} y={posOpposite.y} textAnchor="middle" dominantBaseline="central" fill="#4ade80" className="font-display font-900" fontSize={compact ? 12.5 : 15}>
          {l2}
        </text>
        <text x={posAdjacent.x} y={posAdjacent.y} textAnchor="middle" dominantBaseline="central" fill="#f43f5e" className="font-display font-900" fontSize={compact ? 12.5 : 15}>
          {l3}
        </text>
      </svg>
    );
  }

  return null;
}
