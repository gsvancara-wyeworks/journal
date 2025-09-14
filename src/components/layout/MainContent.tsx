import Calendar from '../pages/Calendar'
import Settings from '../pages/Settings'

type ThemeColor = 'default' | 'pink'
type ThemeMode = 'light' | 'dark'

interface MainContentProps {
  activeSection: string
  themeColor: ThemeColor
  setThemeColor: (color: ThemeColor) => void
  themeMode: ThemeMode
  setThemeMode: (mode: ThemeMode) => void
}

export default function MainContent({ activeSection, themeColor, setThemeColor, themeMode, setThemeMode }: MainContentProps) {
  return (
    <div className="flex-1 p-8 bg-white dark:bg-gray-900 pink:bg-pink-50 pink:dark:bg-pink-950">
      {activeSection === 'calendar' && <Calendar />}
      {activeSection === 'settings' && (
        <Settings 
          themeColor={themeColor} 
          setThemeColor={setThemeColor}
          themeMode={themeMode}
          setThemeMode={setThemeMode}
        />
      )}
    </div>
  )
}
