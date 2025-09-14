interface EmojiProps {
  name: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const emojis = {
  journal: '📓',
  calendar: '🗓️',
  settings: '🎛️',
  sun: '🌞',
  moon: '🌚',
  themeDefault: '🌟',
  themePink: '🌺',
  themeBlue: '🌊',
  themeGreen: '🌿',
  themePurple: '🔮'
}

const sizes = {
  sm: 'text-sm',
  md: 'text-base',
  lg: 'text-lg'
}

export default function Emoji({ name, size = 'md', className = '' }: EmojiProps) {
  const emoji = emojis[name as keyof typeof emojis]
  const sizeClass = sizes[size]
  
  return (
    <span className={`${sizeClass} ${className}`} role="img" aria-label={name}>
      {emoji}
    </span>
  )
}
