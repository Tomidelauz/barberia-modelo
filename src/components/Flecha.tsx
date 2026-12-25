/** Flecha con trazo firme, legible en cualquier tamaño. */
export function Flecha({ dir = 'der', size = 18 }: { dir?: 'der' | 'izq'; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      style={dir === 'izq' ? { transform: 'scaleX(-1)' } : undefined}
    >
      <path d="M4 12h15M13 5.5 19.5 12 13 18.5" />
    </svg>
  )
}
