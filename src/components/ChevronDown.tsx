// Simple ChevronDown icon component with specific dimensions
const ChevronDownIcon = ({ className }: { className?: string }) => {
  return (
    <svg
      className={className}
      viewBox="0 0 12 12"
      height="12"
      width="12"
    >
      <title>chevron-down</title>
      <g fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.2" stroke="currentcolor">
        <polyline points="1.75 4.25 6 8.5 10.25 4.25"></polyline>
      </g>
    </svg>
  )
}

export default ChevronDownIcon