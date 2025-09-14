import SidebarItem from '../ui/SidebarItem'
import Emoji from '../ui/Emoji'

type ThemeColor = 'default' | 'pink'
type ThemeMode = 'light' | 'dark'

interface SidebarProps {
  activeSection: string
  setActiveSection: (section: string) => void
  themeColor: ThemeColor
  themeMode: ThemeMode
}

export default function Sidebar({ activeSection, setActiveSection, themeColor, themeMode }: SidebarProps) {
  return (
    <div className="w-48 p-3 bg-yellow-50 dark:bg-gray-800 pink:bg-pink-100 pink:dark:bg-pink-900 border-r border-yellow-200 dark:border-gray-700 pink:border-pink-300 pink:dark:border-pink-700">
      <h1 className="text-lg font-medium text-gray-800 dark:text-white pink:text-pink-900 pink:dark:text-pink-100 mb-4">
        <Emoji name="journal" className="mr-2" />
        Journal
      </h1>
      <nav className="space-y-1">
        <SidebarItem
          label={<><Emoji name="calendar" className="mr-2" />Calendar</>}
          isActive={activeSection === 'calendar'}
          onClick={() => setActiveSection('calendar')}
          themeColor={themeColor}
          themeMode={themeMode}
        />
        <SidebarItem
          label={<><Emoji name="settings" className="mr-2" />Settings</>}
          isActive={activeSection === 'settings'}
          onClick={() => setActiveSection('settings')}
          themeColor={themeColor}
          themeMode={themeMode}
        />
      </nav>
    </div>
  )
}
