// Tiny helper: turn a pixel "map" (array of equal-length strings) into crisp
// SVG squares. Each character is looked up in `colors`; unknown chars (like '.')
// are transparent. Used for the web-slinger sprite and the hobby icons.
export default function Pixel({ rows, colors, className, title }) {
  const w = rows[0].length
  const h = rows.length
  const rects = []
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      const fill = colors[row[x]]
      if (fill) {
        // 1.02 so neighbouring squares overlap by a hair and leave no seams
        rects.push(
          <rect key={`${x}-${y}`} x={x} y={y} width="1.02" height="1.02" fill={fill} />,
        )
      }
    }
  })
  return (
    <svg
      className={className}
      viewBox={`0 0 ${w} ${h}`}
      shapeRendering="crispEdges"
      role={title ? 'img' : undefined}
      aria-label={title || undefined}
      aria-hidden={title ? undefined : 'true'}
    >
      {rects}
    </svg>
  )
}
