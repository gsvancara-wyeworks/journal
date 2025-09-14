import Emoji from '../../ui/Emoji'

export default function Calendar() {
  return (
    <div>
      <h2 className="text-xl font-light text-gray-800 dark:text-white">
        <Emoji name="calendar" className="mr-2" />
        Calendar
      </h2>
      <p className="text-gray-600 dark:text-gray-300 mt-4">Your calendar view will go here.</p>
    </div>
  )
}
