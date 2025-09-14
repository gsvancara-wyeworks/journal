import SidebarItem from '../ui/SidebarItem'
import Emoji from '../ui/Emoji'

interface SidebarProps {
  activeSection: string
  setActiveSection: (section: string) => void
  isDarkMode: boolean
  setIsDarkMode: (isDark: boolean) => void
}

export default function Sidebar({ activeSection, setActiveSection, isDarkMode, setIsDarkMode }: SidebarProps) {
  return (
    <div className="w-48 p-3 bg-yellow-50 dark:bg-gray-800 border-r border-yellow-200 dark:border-gray-700">
      <h1 className="text-lg font-medium text-gray-800 dark:text-white mb-4">
        <Emoji name="journal" className="mr-2" />
        Journal
      </h1>
      <nav className="space-y-1">
        <SidebarItem
          label={<><Emoji name="calendar" className="mr-2" />Calendar</>}
          isActive={activeSection === 'calendar'}
          onClick={() => setActiveSection('calendar')}
        />
        <SidebarItem
          label={<><Emoji name="settings" className="mr-2" />Settings</>}
          isActive={activeSection === 'settings'}
          onClick={() => setActiveSection('settings')}
        />
      </nav>
    </div>
  )
}
