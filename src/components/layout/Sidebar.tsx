import SidebarItem from '../ui/SidebarItem'
import Emoji from '../ui/Emoji'

type ThemeColor = 'default' | 'pink' | 'blue' | 'green' | 'purple'
type ThemeMode = 'light' | 'dark'

interface SidebarProps {
  activeSection: string
  setActiveSection: (section: string) => void
  themeColor: ThemeColor
  themeMode: ThemeMode
}

export default function Sidebar({ activeSection, setActiveSection, themeColor, themeMode }: SidebarProps) {
  return (
    <div className="w-48 p-3 bg-yellow-50 dark:bg-gray-800 pink:bg-pink-100 pink:dark:bg-pink-900 blue:bg-blue-100 blue:dark:bg-blue-900 green:bg-green-100 green:dark:bg-green-900 purple:bg-purple-100 purple:dark:bg-purple-900 border-r border-yellow-200 dark:border-gray-700 pink:border-pink-300 pink:dark:border-pink-700 blue:border-blue-300 blue:dark:border-blue-700 green:border-green-300 green:dark:border-green-700 purple:border-purple-300 purple:dark:border-purple-700">
      <h1 className="text-lg font-medium text-gray-800 dark:text-white pink:text-pink-900 pink:dark:text-pink-100 blue:text-blue-900 blue:dark:text-blue-100 green:text-green-900 green:dark:text-green-100 purple:text-purple-900 purple:dark:text-purple-100 mb-4">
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
          label={<><Emoji name="storybook" className="mr-2" />Storybook</>}
          isActive={activeSection === 'storybook'}
          onClick={() => setActiveSection('storybook')}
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
