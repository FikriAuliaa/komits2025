import type { ReactNode } from 'react'

export function SidebarWidget({
  title,
  children,
  as: Tag = 'div',
  ...rest
}: {
  title: string
  children: ReactNode
  as?: 'div' | 'nav'
  'aria-label'?: string
}) {
  return (
    <Tag className="border border-garis bg-white" {...rest}>
      <h2 className="bg-biru px-4 py-2.5 text-[16px] font-bold text-white">{title}</h2>
      {children}
    </Tag>
  )
}
