import { useState, useEffect, useCallback } from 'react'
import { API } from './App'

export default function Orders() {
  const [orders, setOrders]   = useState([])
  const [loading, setLoading] = useState(true)

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const res = await fetch(`${API}/orders`)
      const data = await res.json()
      setOrders([...data].reverse())
    } catch { /* silent */ }
    finally { setLoading(false) }
  }, [])

  useEffect(() => { load() }, [load])

  return (
    <div>
      <div style={s.topRow}>
        <div>
          <h1 style={s.pageTitle}>Order History</h1>
          <p style={s.pageSubtitle}>
            {loading ? 'Loading…' : `${orders.length} order${orders.length !== 1 ? 's' : ''}`}
          </p>
        </div>
        <button onClick={load} style={s.refreshBtn} disabled={loading}>
          {loading ? '↺' : '↺ Refresh'}
        </button>
      </div>

      {loading ? (
        <div style={s.loadingMsg}>Loading orders…</div>
      ) : orders.length === 0 ? (
        <div style={s.emptyState}>
          <div style={s.emptyIcon}>◷</div>
          <p style={s.emptyText}>No orders yet</p>
          <p style={s.emptyHint}>Place your first order from the Cart tab</p>
        </div>
      ) : (
        <div style={s.list}>
          {orders.map(order => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      )}
    </div>
  )
}

/* ─── Order Card ───────────────────────────────────────────────────────────── */

function OrderCard({ order }) {
  const [expanded, setExpanded] = useState(false)
  const [hovered, setHovered]   = useState(false)
  const items = order.items || []

  return (
    <div
      style={cardStyle(hovered)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Header row */}
      <div
        style={s.cardHeader}
        onClick={() => setExpanded(x => !x)}
      >
        <div style={s.cardLeft}>
          <span style={s.orderId}>#{order.id}</span>
          <div>
            <div style={s.customerName}>{order.customerName}</div>
            <div style={s.customerEmail}>{order.customerEmail}</div>
          </div>
        </div>

        <div style={s.cardRight}>
          <span style={s.statusBadge}>{order.status || 'CONFIRMED'}</span>
          <span style={s.orderTotal}>€{parseFloat(order.total || 0).toFixed(2)}</span>
          <span style={chevronStyle(expanded)}>›</span>
        </div>
      </div>

      {/* Expanded items */}
      {expanded && items.length > 0 && (
        <div style={s.itemsPane}>
          <div style={s.itemsGrid}>
            {items.map((item, i) => (
              <div key={i} style={s.itemRow}>
                <span style={s.itemEmoji}>{item.product.emoji}</span>
                <span style={s.itemName}>{item.product.name}</span>
                <span style={s.itemQty}>×{item.quantity}</span>
                <span style={s.itemSub}>€{parseFloat(item.subtotal).toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

/* ─── Styles ──────────────────────────────────────────────────────────────── */

const s = {
  topRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: '2rem',
  },
  pageTitle: {
    fontFamily: 'Playfair Display, serif',
    fontSize: 34,
    fontWeight: 600,
    color: '#f0f0f2',
    letterSpacing: '-0.03em',
    marginBottom: 4,
  },
  pageSubtitle: {
    color: '#4b5563',
    fontSize: 14,
  },
  refreshBtn: {
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.07)',
    color: '#6b7280',
    padding: '8px 16px',
    borderRadius: 8,
    fontSize: 13,
    cursor: 'pointer',
    transition: 'all 0.15s',
  },
  loadingMsg: {
    color: '#4b5563',
    textAlign: 'center',
    padding: '4rem',
    fontSize: 14,
  },
  emptyState: {
    textAlign: 'center',
    padding: '6rem 2rem',
  },
  emptyIcon: {
    fontSize: 72,
    color: '#1c1c22',
    marginBottom: 16,
  },
  emptyText: {
    color: '#374151',
    fontSize: 16,
    fontWeight: 600,
    marginBottom: 6,
  },
  emptyHint: {
    color: '#2d3748',
    fontSize: 13,
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.6rem',
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1.1rem 1.4rem',
    cursor: 'pointer',
    userSelect: 'none',
  },
  cardLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: 14,
  },
  orderId: {
    background: 'rgba(245,158,11,0.08)',
    border: '1px solid rgba(245,158,11,0.18)',
    color: '#d97706',
    padding: '4px 10px',
    borderRadius: 6,
    fontSize: 12,
    fontWeight: 700,
    fontFamily: 'monospace',
    letterSpacing: '0.04em',
    flexShrink: 0,
  },
  customerName: {
    fontSize: 14,
    fontWeight: 600,
    color: '#e5e7eb',
    marginBottom: 2,
  },
  customerEmail: {
    fontSize: 12,
    color: '#4b5563',
  },
  cardRight: {
    display: 'flex',
    alignItems: 'center',
    gap: 14,
  },
  statusBadge: {
    background: 'rgba(16,185,129,0.08)',
    border: '1px solid rgba(16,185,129,0.18)',
    color: '#10b981',
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    padding: '4px 9px',
    borderRadius: 5,
  },
  orderTotal: {
    fontFamily: 'Playfair Display, serif',
    fontSize: 18,
    fontWeight: 600,
    color: '#f0f0f2',
    letterSpacing: '-0.02em',
  },
  itemsPane: {
    borderTop: '1px solid rgba(255,255,255,0.05)',
    padding: '1rem 1.4rem 1.2rem',
  },
  itemsGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  itemRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    fontSize: 13,
  },
  itemEmoji: {
    fontSize: 18,
    flexShrink: 0,
  },
  itemName: {
    flex: 1,
    color: '#9ca3af',
  },
  itemQty: {
    color: '#4b5563',
    fontSize: 12,
  },
  itemSub: {
    color: '#6b7280',
    fontWeight: 600,
    minWidth: 64,
    textAlign: 'right',
  },
}

function cardStyle(hovered) {
  return {
    background: hovered ? '#111115' : '#0e0e12',
    border: `1px solid ${hovered ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.05)'}`,
    borderRadius: 14,
    overflow: 'hidden',
    transition: 'all 0.15s',
  }
}

function chevronStyle(expanded) {
  return {
    color: '#374151',
    fontSize: 20,
    lineHeight: 1,
    transition: 'transform 0.2s',
    transform: expanded ? 'rotate(90deg)' : 'none',
    display: 'inline-block',
  }
}
