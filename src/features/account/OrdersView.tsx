import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MinusIcon, PlusIcon } from '../../components/Icons'
import { useStore } from '../../context/StoreContext'
import { formatDate, orderProduct, type Order, type OrderStatus } from './account'
import { assetUrl } from '../../utils/assetUrl'

const STATUS_LABEL: Record<OrderStatus, string> = {
  processing: 'Processing',
  shipped: 'Shipped',
  delivered: 'Delivered',
  returned: 'Returned',
}

const STEPS: OrderStatus[] = ['processing', 'shipped', 'delivered']

export function StatusBadge({ status }: { status: OrderStatus }) {
  const tone = status === 'returned' ? 'border-hair text-muted' : status === 'delivered' ? 'border-black' : 'border-black bg-black text-white'
  return <span className={`micro !text-[9px] border px-2 py-1 whitespace-nowrap ${tone}`}>{STATUS_LABEL[status]}</span>
}

function Timeline({ status }: { status: OrderStatus }) {
  if (status === 'returned') return <p className="text-[12px] text-muted">This order was returned and refunded to the original payment method.</p>
  const at = STEPS.indexOf(status)
  return (
    <ol className="grid grid-cols-3 gap-2" aria-label="Order progress">
      {STEPS.map((s, i) => (
        <li key={s}>
          <div className={`h-[2px] ${i <= at ? 'bg-black' : 'bg-hair'}`} />
          <p className={`micro !text-[9px] mt-2 ${i <= at ? '' : 'text-muted'}`}>{STATUS_LABEL[s]}</p>
        </li>
      ))}
    </ol>
  )
}

function OrderRow({ order, defaultOpen }: { order: Order; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(!!defaultOpen)
  const { formatPrice } = useStore()
  const items = order.lines.reduce((n, l) => n + l.qty, 0)
  const thumbs = order.lines.map((l) => orderProduct(l)).filter((p) => p !== undefined)

  return (
    <li className="border border-hair">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={`order-${order.id}`}
        className="w-full text-left p-4 md:p-5 flex items-center gap-4 md:gap-6 hover:bg-tile/60 transition-colors"
      >
        <div className="hidden sm:flex -space-x-3 shrink-0">
          {thumbs.slice(0, 3).map((p, i) => (
            <div key={p.id + i} className="w-12 aspect-[4/5] bg-white border border-white">
              <img src={assetUrl(p.images[0])} alt="" className="h-full w-full object-cover" loading="lazy" />
            </div>
          ))}
        </div>
        <div className="flex-1 min-w-0 grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-1.5 text-[13px]">
          <div>
            <p className="micro !text-[9px] text-muted">Order</p>
            <p className="font-medium">{order.id}</p>
          </div>
          <div>
            <p className="micro !text-[9px] text-muted">Date</p>
            <p>{formatDate(order.placedAt, { day: 'numeric', month: 'short', year: 'numeric' })}</p>
          </div>
          <div className="hidden md:block">
            <p className="micro !text-[9px] text-muted">Items</p>
            <p>{items}</p>
          </div>
          <div>
            <p className="micro !text-[9px] text-muted">Total</p>
            <p>{formatPrice(order.total)}</p>
          </div>
          <div className="md:hidden self-end">
            <StatusBadge status={order.status} />
          </div>
        </div>
        <div className="hidden md:block">
          <StatusBadge status={order.status} />
        </div>
        <span className="shrink-0">{open ? <MinusIcon /> : <PlusIcon />}</span>
      </button>

      {open ? (
        <div id={`order-${order.id}`} className="border-t border-hair p-4 md:p-6 grid md:grid-cols-[1fr_280px] gap-8 animate-fade-in">
          <div>
            <Timeline status={order.status} />
            <ul className="divide-y divide-hair mt-6 border-y border-hair">
              {order.lines.map((l, i) => {
                const p = orderProduct(l)
                if (!p) return null
                return (
                  <li key={l.productId + l.size + i} className="flex gap-4 py-4">
                    <Link to={`/products/${p.slug}`} className="w-20 aspect-[4/5] bg-white shrink-0">
                      <img src={assetUrl(p.images[0])} alt={p.title} className="h-full w-full object-cover" loading="lazy" />
                    </Link>
                    <div className="flex-1 text-[13px]">
                      <Link to={`/products/${p.slug}`} className="font-medium hover:underline underline-offset-4">{p.title}</Link>
                      <p className="text-muted text-[12px] mt-0.5">{p.color.name} / {l.size}</p>
                      <p className="text-muted text-[12px]">Qty {l.qty}</p>
                    </div>
                    <p className="text-[13px]">{formatPrice(l.price * l.qty)}</p>
                  </li>
                )
              })}
            </ul>
          </div>
          <div className="text-[13px] space-y-6">
            <dl className="space-y-2">
              <div className="flex justify-between"><dt className="text-muted">Subtotal</dt><dd>{formatPrice(order.subtotal)}</dd></div>
              <div className="flex justify-between"><dt className="text-muted">Shipping</dt><dd>{order.shipping ? formatPrice(order.shipping) : 'Free'}</dd></div>
              <div className="flex justify-between border-t border-hair pt-2 font-medium"><dt>Total</dt><dd>{formatPrice(order.total)}</dd></div>
            </dl>
            {order.shipTo ? (
              <div>
                <p className="micro !text-[10px] text-muted mb-1.5">Shipping Address</p>
                <p className="leading-relaxed">{order.shipTo}</p>
              </div>
            ) : null}
            <div>
              <p className="micro !text-[10px] text-muted mb-1.5">Method</p>
              <p>{order.shippingMethod}</p>
              {order.tracking ? <p className="text-muted text-[12px] mt-1">Tracking {order.tracking}</p> : null}
            </div>
            <div>
              <p className="micro !text-[10px] text-muted mb-1.5">Payment</p>
              <p>{order.payment}</p>
            </div>
            {order.status === 'delivered' ? (
              <Link to="/pages/returns" className="btn-outline w-full !h-10">Start a Return</Link>
            ) : null}
          </div>
        </div>
      ) : null}
    </li>
  )
}

const FILTERS = ['all', 'processing', 'shipped', 'delivered', 'returned'] as const

export default function OrdersView({ orders }: { orders: Order[] }) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('all')
  const shown = filter === 'all' ? orders : orders.filter((o) => o.status === filter)

  if (!orders.length) {
    return (
      <div className="bg-tile px-6 py-16 text-center">
        <p className="micro">No orders yet</p>
        <p className="text-[13px] text-muted mt-2">When you place an order it will appear here.</p>
        <Link to="/collections/new" className="btn-black mt-8">Shop New Arrivals</Link>
      </div>
    )
  }

  return (
    <div>
      <div className="no-scrollbar flex gap-5 overflow-x-auto border-b border-hair mb-6" role="tablist" aria-label="Filter orders">
        {FILTERS.map((f) => {
          const n = f === 'all' ? orders.length : orders.filter((o) => o.status === f).length
          return (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={`micro !text-[10px] h-10 border-b-2 -mb-px whitespace-nowrap ${filter === f ? 'border-black' : 'border-transparent text-muted hover:text-black'}`}
            >
              {f === 'all' ? 'All' : STATUS_LABEL[f]} ({n})
            </button>
          )
        })}
      </div>
      {shown.length ? (
        <ul className="space-y-3">
          {shown.map((o, i) => (
            <OrderRow key={o.id} order={o} defaultOpen={i === 0 && filter === 'all'} />
          ))}
        </ul>
      ) : (
        <p className="text-[13px] text-muted py-10 text-center">No {filter} orders.</p>
      )}
    </div>
  )
}
