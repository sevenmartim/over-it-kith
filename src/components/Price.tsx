import { useStore } from '../context/StoreContext'

export default function Price({ eur, compareAt, className = '' }: { eur: number; compareAt?: number; className?: string }) {
  const { formatPrice } = useStore()
  return (
    <span className={className}>
      {compareAt ? <span className="mr-2 text-muted line-through">{formatPrice(compareAt)}</span> : null}
      <span className={compareAt ? 'text-[#B3261E]' : ''}>{formatPrice(eur)}</span>
    </span>
  )
}
