export function Logo({ className }: { className?: string }) {
  return (
    <span className={`logo ${className ?? ''}`} aria-hidden="true">
      <span className="logo__dot" />
      JIN
    </span>
  )
}
