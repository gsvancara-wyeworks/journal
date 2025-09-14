'use client'

import { useState, useEffect } from 'react'
import Sidebar from '../components/layout/Sidebar'
import MainContent from '../components/layout/MainContent'

type ThemeColor = 'default' | 'pink'
type ThemeMode = 'light' | 'dark'

export default function Home() {
  const [activeSection, setActiveSection] = useState('calendar')
  const [themeColor, setThemeColor] = useState<ThemeColor>('default')
  const [themeMode, setThemeMode] = useState<ThemeMode>('light')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const savedColor = localStorage.getItem('themeColor') as ThemeColor
    const savedMode = localStorage.getItem('themeMode') as ThemeMode
    
    if (savedColor) setThemeColor(savedColor)
    if (savedMode) setThemeMode(savedMode)
    
    applyTheme(savedColor || 'default', savedMode || 'light')
  }, [])

  const applyTheme = (color: ThemeColor, mode: ThemeMode) => {
    document.documentElement.classList.remove('dark', 'pink')
    if (mode === 'dark') {
      document.documentElement.classList.add('dark')
    }
    if (color === 'pink') {
      document.documentElement.classList.add('pink')
    }
  }

  useEffect(() => {
    if (!mounted) return
    
    applyTheme(themeColor, themeMode)
    localStorage.setItem('themeColor', themeColor)
    localStorage.setItem('themeMode', themeMode)
  }, [themeColor, themeMode, mounted])

  if (!mounted) {
    return null
  }

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900 pink:bg-pink-50 pink:dark:bg-pink-950">
      <Sidebar 
        activeSection={activeSection} 
        setActiveSection={setActiveSection}
        themeColor={themeColor}
        themeMode={themeMode}
      />
      <MainContent 
        activeSection={activeSection}
        themeColor={themeColor}
        setThemeColor={setThemeColor}
        themeMode={themeMode}
        setThemeMode={setThemeMode}
      />
    </div>
  )
}
