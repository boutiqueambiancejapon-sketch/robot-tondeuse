/**
 * Corps MDX d'un guide du gabarit C. Compilation minimale : pas les encarts de QRT (pièces de robot tondeuse,
 * calendrier du gazon) de components/blog/compile-article. Mêmes liens et mêmes ancres de H2 que les articles de QRT
 * (lien interne, lien marchand affilié, sinon texte simple ; ancre = lib/toc.ts).
 */
import type { ReactNode } from 'react'
import { compileMDX } from 'next-mdx-remote/rsc'
import remarkGfm from 'remark-gfm'
import { mdxComponents } from '@/components/blog/mdx-components'

const composants = {
  a: mdxComponents.a,
  h2: mdxComponents.h2,
  table: ({ children }: { children: ReactNode }) => (
    <div className="defile">
      <table className="tableau">{children}</table>
    </div>
  ),
}

export async function corpsGuide(source: string): Promise<ReactNode> {
  const { content } = await compileMDX({ source, options: { mdxOptions: { remarkPlugins: [remarkGfm] } }, components: composants })
  return content
}
