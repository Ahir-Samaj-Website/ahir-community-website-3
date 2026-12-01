export function StatusBadge({ status }: { status: string }) {
  const label = status.replaceAll('_', ' ')
  return <span className={`admin-status admin-status-${status}`}>{label}</span>
}