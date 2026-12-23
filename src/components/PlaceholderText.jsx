// Rend visible tout marqueur [À COMPLÉTER...] présent dans les textes officiels.
export function PlaceholderText({ text }) {
  if (!text) return null
  const parts = String(text).split(/(\[À COMPLÉTER[^\]]*\])/g)
  return parts.map((part, i) =>
    part.startsWith('[À COMPLÉTER') ? (
      <span key={i} className="placeholder-tag">
        {part}
      </span>
    ) : (
      <span key={i}>{part}</span>
    )
  )
}
