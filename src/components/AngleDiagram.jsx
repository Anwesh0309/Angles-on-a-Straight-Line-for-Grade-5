import React from 'react';

/**
 * AngleDiagram Component
 * Renders an inline SVG diagram of angles on a straight line (summing to 180°).
 * Supports 2-angle and 3-angle splits.
 *
 * @param {Array<{ deg: number, label: string, unknown?: boolean, color?: string }>} segments
 * @param {number} width - Container width
 * @param {number} height - Container height
 * @param {boolean} showDegreeSymbol - whether to append ° if missing
 */
export default function AngleDiagram({
  segments = [
    { deg: 120, label: '120°', unknown: false },
    { deg: 60, label: 'x°', unknown: true }
  ],
  width = 440,
  height = 240,
  interactive = false
}) {
  const cx = width / 2;
  const cy = height - 40; // baseline vertical position
  const maxRadius = Math.min(width / 2 - 40, height - 60);

  // Compute cumulative angle boundaries (in degrees from 0° on the right to 180° on the left)
  let currentAngle = 0;
  const boundaries = [0];

  const processedSegments = segments.map((seg, idx) => {
    const startAngle = currentAngle;
    const endAngle = currentAngle + seg.deg;
    currentAngle = endAngle;
    boundaries.push(endAngle);

    // Mid angle for arc label positioning
    const midAngle = (startAngle + endAngle) / 2;
    return {
      ...seg,
      startAngle,
      endAngle,
      midAngle,
      index: idx
    };
  });

  // Convert polar (angle in deg, radius) to SVG coordinates (x, y)
  // 0° = right (cx + r, cy), 90° = top (cx, cy - r), 180° = left (cx - r, cy)
  const getCoordinates = (angleDeg, radius) => {
    const rad = (angleDeg * Math.PI) / 180;
    const x = cx + radius * Math.cos(rad);
    const y = cy - radius * Math.sin(rad);
    return { x, y };
  };

  // Helper to construct SVG Arc path string
  const describeArc = (startAngle, endAngle, radius) => {
    const start = getCoordinates(startAngle, radius);
    const end = getCoordinates(endAngle, radius);
    const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';

    return [
      'M', start.x, start.y,
      'A', radius, radius, 0, largeArcFlag, 0, end.x, end.y
    ].join(' ');
  };

  // Colors for segments
  const defaultColors = [
    { fill: 'rgba(6, 182, 212, 0.25)', stroke: '#06B6D4', text: '#38BDF8' }, // Cyan
    { fill: 'rgba(245, 158, 11, 0.25)', stroke: '#F59E0B', text: '#FBBF24' }, // Gold / Unknown
    { fill: 'rgba(168, 85, 247, 0.25)', stroke: '#A855F7', text: '#C084FC' }  // Purple
  ];

  return (
    <div className="relative flex items-center justify-center w-full select-none">
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className="overflow-visible drop-shadow-xl"
      >
        <defs>
          {/* Subtle glow filter */}
          <filter id="glow-gold" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
          <filter id="glow-cyan" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Straight Baseline */}
        <line
          x1={30}
          y1={cy}
          x2={width - 30}
          y2={cy}
          stroke="#94A3B8"
          strokeWidth="4"
          strokeLinecap="round"
        />

        {/* Baseline Arrows */}
        <path d={`M 25 ${cy} L 35 ${cy - 5} L 35 ${cy + 5} Z`} fill="#94A3B8" />
        <path d={`M ${width - 25} ${cy} L ${width - 35} ${cy - 5} L ${width - 35} ${cy + 5} Z`} fill="#94A3B8" />

        {/* 180° Straight Line Arc Background Indicator */}
        <path
          d={describeArc(0, 180, maxRadius + 12)}
          fill="none"
          stroke="rgba(255, 255, 255, 0.15)"
          strokeWidth="2"
          strokeDasharray="4 4"
        />

        {/* Segment Arcs and Sector Fills */}
        {processedSegments.map((seg, idx) => {
          const colorTheme = seg.unknown
            ? defaultColors[1] // Gold for unknown/target
            : defaultColors[idx % defaultColors.length];

          const arcRadius = maxRadius * (0.55 + (idx * 0.15));
          const startPt = getCoordinates(seg.startAngle, arcRadius);
          const endPt = getCoordinates(seg.endAngle, arcRadius);

          // Sector path for filled area
          const vStart = getCoordinates(seg.startAngle, maxRadius);
          const vEnd = getCoordinates(seg.endAngle, maxRadius);
          const sectorPath = [
            'M', cx, cy,
            'L', vStart.x, vStart.y,
            'A', maxRadius, maxRadius, 0, (seg.endAngle - seg.startAngle > 180 ? 1 : 0), 0, vEnd.x, vEnd.y,
            'Z'
          ].join(' ');

          return (
            <g key={idx}>
              {/* Sector Background Fill */}
              <path
                d={sectorPath}
                fill={seg.unknown ? 'rgba(245, 158, 11, 0.18)' : colorTheme.fill}
                className="transition-all duration-300"
              />

              {/* Angle Arc Line */}
              <path
                d={describeArc(seg.startAngle, seg.endAngle, arcRadius)}
                fill="none"
                stroke={seg.unknown ? '#F59E0B' : colorTheme.stroke}
                strokeWidth={seg.unknown ? '4' : '3'}
                filter={seg.unknown ? 'url(#glow-gold)' : undefined}
                className="transition-all duration-300"
              />
            </g>
          );
        })}

        {/* Dividing Rays */}
        {boundaries.map((angleDeg, idx) => {
          if (angleDeg === 0 || angleDeg === 180) return null; // Baseline already drawn
          const pt = getCoordinates(angleDeg, maxRadius);
          return (
            <g key={`ray-${idx}`}>
              <line
                x1={cx}
                y1={cy}
                x2={pt.x}
                y2={pt.y}
                stroke="#F8FAFC"
                strokeWidth="4"
                strokeLinecap="round"
                className="transition-all duration-300"
              />
              <circle cx={pt.x} cy={pt.y} r="5" fill="#38BDF8" />
            </g>
          );
        })}

        {/* Vertex Point */}
        <circle cx={cx} cy={cy} r="7" fill="#F59E0B" stroke="#F8FAFC" strokeWidth="2.5" />

        {/* Angle Labels */}
        {processedSegments.map((seg, idx) => {
          const colorTheme = seg.unknown
            ? defaultColors[1]
            : defaultColors[idx % defaultColors.length];

          const labelRadius = maxRadius * (0.65 + (idx * 0.12));
          const labelPt = getCoordinates(seg.midAngle, labelRadius);

          return (
            <g key={`label-${idx}`} className="transition-all duration-300">
              <rect
                x={labelPt.x - 30}
                y={labelPt.y - 18}
                width="60"
                height="32"
                rx="16"
                fill={seg.unknown ? '#F59E0B' : '#0F172A'}
                stroke={seg.unknown ? '#FDE68A' : colorTheme.stroke}
                strokeWidth="2"
                className="drop-shadow-lg"
              />
              <text
                x={labelPt.x}
                y={labelPt.y + 5}
                textAnchor="middle"
                fill={seg.unknown ? '#0F172A' : colorTheme.text}
                fontSize="17"
                fontWeight="900"
                className="font-extrabold tracking-wide"
              >
                {seg.label}
              </text>
            </g>
          );
        })}

        {/* Baseline 180° Label Indicator */}
        <text
          x={cx}
          y={cy + 28}
          textAnchor="middle"
          fill="#94A3B8"
          fontSize="13"
          fontWeight="700"
          className="uppercase tracking-wider"
        >
          Straight Line = 180°
        </text>
      </svg>
    </div>
  );
}
