import Calendar from '../pages/Calendar'
import Storybook from '../pages/Storybook'
import Settings from '../pages/Settings'

type ThemeColor = 'default' | 'pink' | 'blue' | 'green' | 'purple'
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
    <div className="flex-1 p-8 bg-white dark:bg-gray-900 pink:bg-pink-50 pink:dark:bg-pink-950 blue:bg-blue-50 blue:dark:bg-blue-950 green:bg-green-50 green:dark:bg-green-950 purple:bg-purple-50 purple:dark:bg-purple-950">
      {activeSection === 'calendar' && <Calendar />}
      {activeSection === 'storybook' && (
        <Storybook 
          themeColor={themeColor}
          setThemeColor={setThemeColor}
          themeMode={themeMode} 
          setThemeMode={setThemeMode} 
        />
      )}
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
