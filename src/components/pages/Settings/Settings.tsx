import Emoji from '../../ui/Emoji'

type ThemeColor = 'default' | 'pink' | 'blue' | 'green' | 'purple'
type ThemeMode = 'light' | 'dark'

interface SettingsProps {
  themeColor: ThemeColor
  setThemeColor: (color: ThemeColor) => void
  themeMode: ThemeMode
  setThemeMode: (mode: ThemeMode) => void
}

export default function Settings({ themeColor, setThemeColor, themeMode, setThemeMode }: SettingsProps) {
  const resetSettings = () => {
    setThemeMode('light')
    setThemeColor('default')
  }

  return (
    <div>
      <h2 className="text-xl font-light text-gray-800 dark:text-white pink:text-pink-900 pink:dark:text-pink-100 blue:text-blue-900 blue:dark:text-blue-100 green:text-green-900 green:dark:text-green-100 purple:text-purple-900 purple:dark:text-purple-100">
        <Emoji name="settings" className="mr-2" />
        Settings
      </h2>
      
      <div className="mt-6 space-y-4">
        {/* Theme Mode */}
        <div className="p-3 bg-gray-50 dark:bg-gray-800 pink:bg-pink-100 pink:dark:bg-pink-900 blue:bg-blue-100 blue:dark:bg-blue-900 green:bg-green-100 green:dark:bg-green-900 rounded-md">
          <span className="text-gray-700 dark:text-gray-200 pink:text-pink-800 pink:dark:text-pink-200 blue:text-blue-800 blue:dark:text-blue-200 green:text-green-800 green:dark:text-green-200 block mb-3">Mode</span>
          <div className="flex gap-2">
            <button
              onClick={() => setThemeMode('light')}
              className={`px-3 py-2 rounded-md text-sm ${
                themeMode === 'light' 
                  ? 'bg-blue-200 text-blue-900' 
                  : 'bg-gray-200 dark:bg-gray-700 pink:bg-pink-200 pink:dark:bg-pink-800 blue:bg-blue-200 blue:dark:bg-blue-800 green:bg-green-200 green:dark:bg-green-800 text-gray-700 dark:text-gray-200 pink:text-pink-800 pink:dark:text-pink-200 blue:text-blue-800 blue:dark:text-blue-200 green:text-green-800 green:dark:text-green-200 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
            >
              <Emoji name="sun" className="mr-1" />
              Light
            </button>
            <button
              onClick={() => setThemeMode('dark')}
              className={`px-3 py-2 rounded-md text-sm ${
                themeMode === 'dark' 
                  ? 'bg-gray-700 text-white' 
                  : 'bg-gray-200 dark:bg-gray-700 pink:bg-pink-200 pink:dark:bg-pink-800 blue:bg-blue-200 blue:dark:bg-blue-800 green:bg-green-200 green:dark:bg-green-800 text-gray-700 dark:text-gray-200 pink:text-pink-800 pink:dark:text-pink-200 blue:text-blue-800 blue:dark:text-blue-200 green:text-green-800 green:dark:text-green-200 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
            >
              <Emoji name="moon" className="mr-1" />
              Dark
            </button>
          </div>
        </div>

        {/* Theme Color */}
        <div className="p-3 bg-gray-50 dark:bg-gray-800 pink:bg-pink-100 pink:dark:bg-pink-900 blue:bg-blue-100 blue:dark:bg-blue-900 green:bg-green-100 green:dark:bg-green-900 rounded-md">
          <span className="text-gray-700 dark:text-gray-200 pink:text-pink-800 pink:dark:text-pink-200 blue:text-blue-800 blue:dark:text-blue-200 green:text-green-800 green:dark:text-green-200 block mb-3">Color Theme</span>
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setThemeColor('default')}
              className={`px-3 py-2 rounded-md text-sm ${
                themeColor === 'default' 
                  ? 'bg-yellow-200 text-yellow-900' 
                  : 'bg-gray-200 dark:bg-gray-700 pink:bg-pink-200 pink:dark:bg-pink-800 blue:bg-blue-200 blue:dark:bg-blue-800 green:bg-green-200 green:dark:bg-green-800 text-gray-700 dark:text-gray-200 pink:text-pink-800 pink:dark:text-pink-200 blue:text-blue-800 blue:dark:text-blue-200 green:text-green-800 green:dark:text-green-200 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
            >
              <Emoji name="themeDefault" className="mr-1" />
              Default
            </button>
            <button
              onClick={() => setThemeColor('pink')}
              className={`px-3 py-2 rounded-md text-sm ${
                themeColor === 'pink' 
                  ? 'bg-pink-300 text-pink-900' 
                  : 'bg-gray-200 dark:bg-gray-700 pink:bg-pink-200 pink:dark:bg-pink-800 blue:bg-blue-200 blue:dark:bg-blue-800 green:bg-green-200 green:dark:bg-green-800 text-gray-700 dark:text-gray-200 pink:text-pink-800 pink:dark:text-pink-200 blue:text-blue-800 blue:dark:text-blue-200 green:text-green-800 green:dark:text-green-200 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
            >
              <Emoji name="themePink" className="mr-1" />
              Pink
            </button>
            <button
              onClick={() => setThemeColor('blue')}
              className={`px-3 py-2 rounded-md text-sm ${
                themeColor === 'blue' 
                  ? 'bg-blue-300 text-blue-900' 
                  : 'bg-gray-200 dark:bg-gray-700 pink:bg-pink-200 pink:dark:bg-pink-800 blue:bg-blue-200 blue:dark:bg-blue-800 green:bg-green-200 green:dark:bg-green-800 text-gray-700 dark:text-gray-200 pink:text-pink-800 pink:dark:text-pink-200 blue:text-blue-800 blue:dark:text-blue-200 green:text-green-800 green:dark:text-green-200 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
            >
              <Emoji name="themeBlue" className="mr-1" />
              Blue
            </button>
            <button
              onClick={() => setThemeColor('green')}
              className={`px-3 py-2 rounded-md text-sm ${
                themeColor === 'green' 
                  ? 'bg-green-300 text-green-900' 
                  : 'bg-gray-200 dark:bg-gray-700 pink:bg-pink-200 pink:dark:bg-pink-800 blue:bg-blue-200 blue:dark:bg-blue-800 green:bg-green-200 green:dark:bg-green-800 purple:bg-purple-200 purple:dark:bg-purple-800 text-gray-700 dark:text-gray-200 pink:text-pink-800 pink:dark:text-pink-200 blue:text-blue-800 blue:dark:text-blue-200 green:text-green-800 green:dark:text-green-200 purple:text-purple-800 purple:dark:text-purple-200 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
            >
              <Emoji name="themeGreen" className="mr-1" />
              Green
            </button>
            <button
              onClick={() => setThemeColor('purple')}
              className={`px-3 py-2 rounded-md text-sm ${
                themeColor === 'purple' 
                  ? 'bg-purple-300 text-purple-900' 
                  : 'bg-gray-200 dark:bg-gray-700 pink:bg-pink-200 pink:dark:bg-pink-800 blue:bg-blue-200 blue:dark:blue-800 green:bg-green-200 green:dark:bg-green-800 purple:bg-purple-200 purple:dark:bg-purple-800 text-gray-700 dark:text-gray-200 pink:text-pink-800 pink:dark:text-pink-200 blue:text-blue-800 blue:dark:text-blue-200 green:text-green-800 green:dark:text-green-200 purple:text-purple-800 purple:dark:text-purple-200 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
            >
              <Emoji name="themePurple" className="mr-1" />
              Purple
            </button>
          </div>
        </div>

        {/* Reset Button */}
        <div className="p-3 bg-gray-50 dark:bg-gray-800 pink:bg-pink-100 pink:dark:bg-pink-900 blue:bg-blue-100 blue:dark:bg-blue-900 green:bg-green-100 green:dark:bg-green-900 rounded-md">
          <button
            onClick={resetSettings}
            className="px-4 py-2 bg-red-100 dark:bg-red-900 pink:bg-red-100 pink:dark:bg-red-900 blue:bg-red-100 blue:dark:bg-red-900 green:bg-red-100 green:dark:bg-red-900 text-red-800 dark:text-red-200 pink:text-red-800 pink:dark:text-red-200 blue:text-red-800 blue:dark:text-red-200 green:text-red-800 green:dark:text-red-200 rounded-md text-sm hover:bg-red-200 dark:hover:bg-red-800 pink:hover:bg-red-200 pink:dark:hover:bg-red-800 blue:hover:bg-red-200 blue:dark:hover:bg-red-800 green:hover:bg-red-200 green:dark:hover:bg-red-800"
          >
            <Emoji name="reset" className="mr-1" />
            Reset to Default
          </button>
        </div>
      </div>
    </div>
  )
}
