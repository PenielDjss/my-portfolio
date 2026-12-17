import { useState } from "react"

/** Pagination « Voir plus » des listes CMS Framer. */
export function useLoadMore<T>(items: T[], pageSize: number) {
  const [count, setCount] = useState(pageSize)
  return {
    visible: items.slice(0, count),
    hasMore: count < items.length,
    loadMore: () => setCount((c) => c + pageSize),
  }
}
