import { ReactNode } from 'react'

type ThemeColor = 'default' | 'pink' | 'blue' | 'green' | 'purple'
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
    if (themeColor === 'blue') {
      return themeMode === 'dark' ? 'bg-blue-800' : 'bg-blue-200'
    }
    if (themeColor === 'green') {
      return themeMode === 'dark' ? 'bg-green-800' : 'bg-green-200'
    }
    if (themeColor === 'purple') {
      return themeMode === 'dark' ? 'bg-purple-800' : 'bg-purple-200'
    }
    return themeMode === 'dark' ? 'bg-gray-700' : 'bg-yellow-200'
  }

  return (
    <button 
      onClick={onClick}
      className={`w-full text-left p-2 hover:bg-yellow-100 dark:hover:bg-gray-700 pink:hover:bg-pink-200 pink:dark:hover:bg-pink-800 blue:hover:bg-blue-200 blue:dark:hover:bg-blue-800 green:hover:bg-green-200 green:dark:hover:bg-green-800 purple:hover:bg-purple-200 purple:dark:hover:bg-purple-800 rounded-md text-gray-700 dark:text-gray-200 pink:text-pink-800 pink:dark:text-pink-200 blue:text-blue-800 blue:dark:text-blue-200 green:text-green-800 green:dark:text-green-200 purple:text-purple-800 purple:dark:text-purple-200 text-sm ${getActiveClass()}`}
    >
      {label}
    </button>
  )
}
