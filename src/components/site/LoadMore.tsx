import { ButtonLabel, primaryButtonClasses } from "@/components/site/ButtonLink"

/** Bouton « Voir plus » (« Load More Button » de Framer). */
export function LoadMoreButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className={primaryButtonClasses}>
      <ButtonLabel>{label}</ButtonLabel>
    </button>
  )
}
