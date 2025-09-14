import Emoji from '../../ui/Emoji'

type ThemeColor = 'default' | 'pink' | 'blue' | 'green' | 'purple'
type ThemeMode = 'light' | 'dark'

interface StorybookProps {
  themeColor: ThemeColor
  setThemeColor: (color: ThemeColor) => void
  themeMode: ThemeMode
  setThemeMode: (mode: ThemeMode) => void
}

export default function Storybook({ themeColor, setThemeColor, themeMode, setThemeMode }: StorybookProps) {
  const resetSettings = () => {
    setThemeMode('light')
    setThemeColor('default')
  }

  return (
    <div className="flex">
      <div className="flex-1">
        <h2 className="text-xl font-light text-gray-800 dark:text-white pink:text-pink-900 pink:dark:text-pink-100 blue:text-blue-900 blue:dark:text-blue-100 green:text-green-900 green:dark:text-green-100 purple:text-purple-900 purple:dark:text-purple-100">
          <Emoji name="storybook" className="mr-2" />
          Storybook
        </h2>
        <p className="text-gray-600 dark:text-gray-300 pink:text-pink-700 pink:dark:text-pink-300 blue:text-blue-700 blue:dark:text-blue-300 green:text-green-700 green:dark:text-green-300 purple:text-purple-700 purple:dark:text-purple-300 mt-4">Your storybook view will go here.</p>
      </div>
      
      <div className="w-16 ml-4 flex flex-col items-center space-y-2">
        {/* Mode Controls */}
        <button
          onClick={() => setThemeMode('light')}
          className={`p-2 rounded-md ${
            themeMode === 'light' 
              ? 'bg-blue-200 text-blue-900' 
              : 'bg-gray-200 dark:bg-gray-700 pink:bg-pink-200 pink:dark:bg-pink-800 blue:bg-blue-200 blue:dark:bg-blue-800 green:bg-green-200 green:dark:bg-green-800 purple:bg-purple-200 purple:dark:bg-purple-800 text-gray-700 dark:text-gray-200 pink:text-pink-800 pink:dark:text-pink-200 blue:text-blue-800 blue:dark:text-blue-200 green:text-green-800 green:dark:text-green-200 purple:text-purple-800 purple:dark:text-purple-200 hover:bg-gray-300 dark:hover:bg-gray-600'
          }`}
        >
          <Emoji name="sun" />
        </button>
        <button
          onClick={() => setThemeMode('dark')}
          className={`p-2 rounded-md ${
            themeMode === 'dark' 
              ? 'bg-gray-700 text-white' 
              : 'bg-gray-200 dark:bg-gray-700 pink:bg-pink-200 pink:dark:bg-pink-800 blue:bg-blue-200 blue:dark:bg-blue-800 green:bg-green-200 green:dark:bg-green-800 purple:bg-purple-200 purple:dark:bg-purple-800 text-gray-700 dark:text-gray-200 pink:text-pink-800 pink:dark:text-pink-200 blue:text-blue-800 blue:dark:text-blue-200 green:text-green-800 green:dark:text-green-200 purple:text-purple-800 purple:dark:text-purple-200 hover:bg-gray-300 dark:hover:bg-gray-600'
          }`}
        >
          <Emoji name="moon" />
        </button>

        {/* Divider */}
        <div className="w-8 h-px bg-gray-300 dark:bg-gray-600 my-1"></div>

        {/* Color Theme Controls */}
        <button
          onClick={() => setThemeColor('default')}
          className={`p-2 rounded-md ${
            themeColor === 'default' 
              ? 'bg-yellow-200 text-yellow-900' 
              : 'bg-gray-200 dark:bg-gray-700 pink:bg-pink-200 pink:dark:bg-pink-800 blue:bg-blue-200 blue:dark:bg-blue-800 green:bg-green-200 green:dark:bg-green-800 purple:bg-purple-200 purple:dark:bg-purple-800 text-gray-700 dark:text-gray-200 pink:text-pink-800 pink:dark:text-pink-200 blue:text-blue-800 blue:dark:text-blue-200 green:text-green-800 green:dark:text-green-200 purple:text-purple-800 purple:dark:text-purple-200 hover:bg-gray-300 dark:hover:bg-gray-600'
          }`}
        >
          <Emoji name="themeDefault" />
        </button>
        <button
          onClick={() => setThemeColor('pink')}
          className={`p-2 rounded-md ${
            themeColor === 'pink' 
              ? 'bg-pink-300 text-pink-900' 
              : 'bg-gray-200 dark:bg-gray-700 pink:bg-pink-200 pink:dark:bg-pink-800 blue:bg-blue-200 blue:dark:bg-blue-800 green:bg-green-200 green:dark:bg-green-800 purple:bg-purple-200 purple:dark:bg-purple-800 text-gray-700 dark:text-gray-200 pink:text-pink-800 pink:dark:text-pink-200 blue:text-blue-800 blue:dark:text-blue-200 green:text-green-800 green:dark:text-green-200 purple:text-purple-800 purple:dark:text-purple-200 hover:bg-gray-300 dark:hover:bg-gray-600'
          }`}
        >
          <Emoji name="themePink" />
        </button>
        <button
          onClick={() => setThemeColor('blue')}
          className={`p-2 rounded-md ${
            themeColor === 'blue' 
              ? 'bg-blue-300 text-blue-900' 
              : 'bg-gray-200 dark:bg-gray-700 pink:bg-pink-200 pink:dark:bg-pink-800 blue:bg-blue-200 blue:dark:bg-blue-800 green:bg-green-200 green:dark:bg-green-800 purple:bg-purple-200 purple:dark:bg-purple-800 text-gray-700 dark:text-gray-200 pink:text-pink-800 pink:dark:text-pink-200 blue:text-blue-800 blue:dark:text-blue-200 green:text-green-800 green:dark:text-green-200 purple:text-purple-800 purple:dark:text-purple-200 hover:bg-gray-300 dark:hover:bg-gray-600'
          }`}
        >
          <Emoji name="themeBlue" />
        </button>
        <button
          onClick={() => setThemeColor('green')}
          className={`p-2 rounded-md ${
            themeColor === 'green' 
              ? 'bg-green-300 text-green-900' 
              : 'bg-gray-200 dark:bg-gray-700 pink:bg-pink-200 pink:dark:bg-pink-800 blue:bg-blue-200 blue:dark:bg-blue-800 green:bg-green-200 green:dark:bg-green-800 purple:bg-purple-200 purple:dark:bg-purple-800 text-gray-700 dark:text-gray-200 pink:text-pink-800 pink:dark:text-pink-200 blue:text-blue-800 blue:dark:text-blue-200 green:text-green-800 green:dark:text-green-200 purple:text-purple-800 purple:dark:text-purple-200 hover:bg-gray-300 dark:hover:bg-gray-600'
          }`}
        >
          <Emoji name="themeGreen" />
        </button>
        <button
          onClick={() => setThemeColor('purple')}
          className={`p-2 rounded-md ${
            themeColor === 'purple' 
              ? 'bg-purple-300 text-purple-900' 
              : 'bg-gray-200 dark:bg-gray-700 pink:bg-pink-200 pink:dark:bg-pink-800 blue:bg-blue-200 blue:dark:bg-blue-800 green:bg-green-200 green:dark:bg-green-800 purple:bg-purple-200 purple:dark:bg-purple-800 text-gray-700 dark:text-gray-200 pink:text-pink-800 pink:dark:text-pink-200 blue:text-blue-800 blue:dark:text-blue-200 green:text-green-800 green:dark:text-green-200 purple:text-purple-800 purple:dark:text-purple-200 hover:bg-gray-300 dark:hover:bg-gray-600'
          }`}
        >
          <Emoji name="themePurple" />
        </button>

        {/* Divider */}
        <div className="w-8 h-px bg-gray-300 dark:bg-gray-600 my-1"></div>

        {/* Reset Button */}
        <button
          onClick={resetSettings}
          className="p-2 rounded-md bg-gray-200 dark:bg-gray-700 pink:bg-pink-200 pink:dark:bg-pink-800 blue:bg-blue-200 blue:dark:bg-blue-800 green:bg-green-200 green:dark:bg-green-800 purple:bg-purple-200 purple:dark:bg-purple-800 text-gray-700 dark:text-gray-200 pink:text-pink-800 pink:dark:text-pink-200 blue:text-blue-800 blue:dark:text-blue-200 green:text-green-800 green:dark:text-green-200 purple:text-purple-800 purple:dark:text-purple-200 hover:bg-gray-300 dark:hover:bg-gray-600"
        >
          <Emoji name="reset" />
        </button>
      </div>
    </div>
  )
}
