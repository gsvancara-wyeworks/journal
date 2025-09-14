import { ReactNode } from 'react'

interface SidebarItemProps {
  label: string | ReactNode
  isActive: boolean
  onClick: () => void
}

export default function SidebarItem({ label, isActive, onClick }: SidebarItemProps) {
  return (
    <button 
      onClick={onClick}
      className={`w-full text-left p-2 hover:bg-yellow-100 dark:hover:bg-gray-700 rounded-md text-gray-700 dark:text-gray-200 text-sm ${
        isActive ? 'bg-yellow-200 dark:bg-gray-700' : ''
      }`}
    >
      {label}
    </button>
  )
}
