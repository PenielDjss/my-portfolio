export default function PageLoader() {
  return (
    <div
      role="status"
      aria-label="Chargement"
      className="flex min-h-svh items-center justify-center"
    >
      <div className="size-8 animate-spin rounded-full border-4 border-muted border-t-primary" />
    </div>
  )
}
