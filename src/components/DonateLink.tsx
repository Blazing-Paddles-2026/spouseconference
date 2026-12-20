import { RRFF_GIVING_URL } from '@/lib/giving'

export default function DonateLink({ lightBackground = false }: { lightBackground?: boolean }) {
  const color = lightBackground ? 'text-orange-800' : 'text-orange-400'
  return (
    <p className="mb-3 text-sm">
      <a
        href={RRFF_GIVING_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`${color} font-medium underline underline-offset-4 hover:no-underline`}
      >
        Donate to the Round Rock Fire Foundation
      </a>
    </p>
  )
}
