import type { ElementType, ReactNode } from 'react'

/** Content for screen readers only (Tailwind `sr-only`). */
export default function VisuallyHidden({ children, as: Tag = 'span' }: { children: ReactNode; as?: ElementType }) {
  return <Tag className="sr-only">{children}</Tag>
}
