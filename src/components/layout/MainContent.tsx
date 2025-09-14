import Calendar from '../pages/Calendar'
import Settings from '../pages/Settings'

interface MainContentProps {
  activeSection: string
  isDarkMode: boolean
  setIsDarkMode: (isDark: boolean) => void
}

export default function MainContent({ activeSection, isDarkMode, setIsDarkMode }: MainContentProps) {
  return (
    <div className="flex-1 p-8 bg-white dark:bg-gray-900">
      {activeSection === 'calendar' && <Calendar />}
      {activeSection === 'settings' && <Settings isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />}
    </div>
  )
}
