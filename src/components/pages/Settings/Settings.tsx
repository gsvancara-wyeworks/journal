import Emoji from '../../ui/Emoji'

interface SettingsProps {
  isDarkMode: boolean
  setIsDarkMode: (isDark: boolean) => void
}

export default function Settings({ isDarkMode, setIsDarkMode }: SettingsProps) {
  return (
    <div>
      <h2 className="text-xl font-light text-gray-800 dark:text-white">
        <Emoji name="settings" className="mr-2" />
        Settings
      </h2>
      <div className="mt-6">
        <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-md">
          <span className="text-gray-700 dark:text-gray-200">Theme</span>
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="flex items-center p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-md text-gray-700 dark:text-gray-200"
          >
            <Emoji name={isDarkMode ? 'sun' : 'moon'} className="mr-2" />
            {isDarkMode ? 'Light Mode' : 'Dark Mode'}
          </button>
        </div>
      </div>
    </div>
  )
}
