// Rend visible tout marqueur [À COMPLÉTER...] ou [TO BE COMPLETED...] présent dans les textes.
export function PlaceholderText({ text }) {
  if (!text) return null
  const parts = String(text).split(/(\[(?:À COMPLÉTER|TO BE COMPLETED)[^\]]*\])/g)
  return parts.map((part, i) =>
    part.startsWith('[À COMPLÉTER') || part.startsWith('[TO BE COMPLETED') ? (
      <span key={i} className="placeholder-tag">
        {part}
      </span>
    ) : (
      <span key={i}>{part}</span>
    )
  )
}
