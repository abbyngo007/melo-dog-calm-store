/* Subtle decorative cloud shapes — max opacity 8% */

export function CloudSmall({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 120 50" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="60" cy="35" rx="60" ry="15" fill="currentColor" />
      <ellipse cx="35" cy="28" rx="30" ry="20" fill="currentColor" />
      <ellipse cx="80" cy="25" rx="32" ry="20" fill="currentColor" />
      <ellipse cx="58" cy="20" rx="28" ry="18" fill="currentColor" />
    </svg>
  )
}

export function CloudMedium({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 200 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="100" cy="55" rx="100" ry="25" fill="currentColor" />
      <ellipse cx="55"  cy="43" rx="50"  ry="32" fill="currentColor" />
      <ellipse cx="140" cy="38" rx="55"  ry="32" fill="currentColor" />
      <ellipse cx="98"  cy="30" rx="48"  ry="28" fill="currentColor" />
    </svg>
  )
}

/* Kept for any legacy references — renders nothing visible */
export function HeroCloudScene() { return null }
export function SectionClouds()  { return null }
