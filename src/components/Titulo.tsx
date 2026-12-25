import { motion } from 'motion/react'
import type { ReactNode } from 'react'

export function Titulo({ eyebrow, children, bajada, chico }: { eyebrow: string; children: ReactNode; bajada?: string; chico?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}
      className="mb-12 md:mb-16"
    >
      <p className="eyebrow mb-4">{eyebrow}</p>
      <h2 className={`titulo ${chico ? 'lg:!text-[clamp(2.6rem,4.4vw,4.2rem)]' : ''}`}>{children}</h2>
      {bajada && <p className="mt-5 max-w-lg text-muted">{bajada}</p>}
    </motion.div>
  )
}
