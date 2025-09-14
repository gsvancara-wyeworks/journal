import { ReactNode } from 'react'

type ThemeColor = 'default' | 'pink'
type ThemeMode = 'light' | 'dark'

interface SidebarItemProps {
  label: string | ReactNode
  isActive: boolean
  onClick: () => void
  themeColor: ThemeColor
  themeMode: ThemeMode
}

export default function SidebarItem({ label, isActive, onClick, themeColor, themeMode }: SidebarItemProps) {
  const getActiveClass = () => {
    if (!isActive) return ''
    
    if (themeColor === 'pink') {
      return themeMode === 'dark' ? 'bg-pink-800' : 'bg-pink-200'
    }
    return themeMode === 'dark' ? 'bg-gray-700' : 'bg-yellow-200'
  }

  return (
    <button 
      onClick={onClick}
      className={`w-full text-left p-2 hover:bg-yellow-100 dark:hover:bg-gray-700 pink:hover:bg-pink-200 pink:dark:hover:bg-pink-800 rounded-md text-gray-700 dark:text-gray-200 pink:text-pink-800 pink:dark:text-pink-200 text-sm ${getActiveClass()}`}
    >
      {label}
    </button>
  )
}
