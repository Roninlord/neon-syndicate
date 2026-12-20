import type { SocialId } from '../data/site'

interface IconProps {
  className?: string
}

export function SocialIcon({ id, className }: { id: SocialId; className?: string }) {
  switch (id) {
    case 'twitch':
      return <TwitchIcon className={className} />
    case 'kick':
      return <KickIcon className={className} />
    case 'x':
      return <XIcon className={className} />
    case 'discord':
      return <DiscordIcon className={className} />
  }
}

function TwitchIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M4.3 2 2.1 5.6v13.2h4.7V22l3.3-3.2h3.8L21.9 13V2H4.3zm15.4 10.1-2.7 2.7h-3.8l-2.4 2.3v-2.3H7.4V4.1h12.3v8zM16.6 7.1v5h-1.8v-5h1.8zm-4.7 0v5H10v-5h1.9z"
      />
    </svg>
  )
}

function KickIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M3 3h6.2v6.1L13.8 3H21l-6.6 8.1L21 21h-7.3l-4.5-6.3V21H3z"
      />
    </svg>
  )
}

function XIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M14.7 10.4 22.1 2h-1.8l-6.4 7.3L8.8 2H2.2l7.8 11.2L2.2 22h1.8l6.8-7.8L15.2 22h6.6zm-2.4 2.8-.8-1.1L5.1 3.3h2.7l5.1 7.2.8 1.1 6.6 9.3h-2.7z"
      />
    </svg>
  )
}

function DiscordIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M19.54 5.34A17.3 17.3 0 0 0 15.3 4l-.2.4a16 16 0 0 1 3.76 1.2 12.9 12.9 0 0 0-13.72 0A16 16 0 0 1 8.9 4.4L8.7 4a17.3 17.3 0 0 0-4.24 1.34C2.2 8.58 1.5 11.7 1.86 14.78A17.4 17.4 0 0 0 7.2 17.5l.86-1.18a11.3 11.3 0 0 1-1.8-.86l.44-.34a12.5 12.5 0 0 0 10.6 0l.44.34a11.3 11.3 0 0 1-1.8.86l.86 1.18a17.4 17.4 0 0 0 5.34-2.72c.42-3.56-.66-6.66-2.6-9.44zM8.68 13.9c-1.04 0-1.9-.96-1.9-2.14s.84-2.14 1.9-2.14 1.92.96 1.9 2.14c0 1.18-.84 2.14-1.9 2.14zm6.64 0c-1.04 0-1.9-.96-1.9-2.14s.84-2.14 1.9-2.14 1.92.96 1.9 2.14c0 1.18-.84 2.14-1.9 2.14z"
      />
    </svg>
  )
}

export function MenuIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M4 7h16v1.6H4zm0 4.2h16v1.6H4zm0 4.2h16V17H4z" />
    </svg>
  )
}

export function CloseIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="m6.4 5.3 5.6 5.6 5.6-5.6 1.1 1.1-5.6 5.6 5.6 5.6-1.1 1.1-5.6-5.6-5.6 5.6-1.1-1.1 5.6-5.6-5.6-5.6z"
      />
    </svg>
  )
}

export function ArrowIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M13.2 5.3 19 11.1H4v1.8h15L13.2 18.7l1.3 1.3L21.5 12l-7-7z" />
    </svg>
  )
}
