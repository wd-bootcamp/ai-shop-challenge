import { useState, useEffect, useCallback } from 'react'
import ProductGrid from './ProductGrid'
import Cart from './Cart'
import Orders from './Orders'

export const API = 'http://localhost:8080/api'

export default function App() {
  const [view, setView] = useState('products')
  const [cartCount, setCartCount] = useState(0)
  const [toasts, setToasts] = useState([])

  const addToast = useCallback((message, type = 'success') => {
    const id = Date.now()
    setToasts(prev => [...prev, { id, message, type }])
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3500)
  }, [])

  const refreshCartCount = useCallback(async () => {
    try {
      const res = await fetch(`${API}/cart`)
      const cart = await res.json()
      setCartCount(cart.itemCount || 0)
    } catch { /* backend may not be running */ }
  }, [])

  useEffect(() => { refreshCartCount() }, [refreshCartCount])

  return (
    <div style={{ minHeight: '100vh', background: '#080809' }}>

      {/* ── Nav ── */}
      <header style={s.nav}>
        <div style={s.navInner}>
          <div style={s.brand}>
            <span style={s.brandMark}>◈</span>
            <span style={s.brandName}>TechShop</span>
            <span style={s.workshopPill}>Workshop Demo</span>
          </div>

          <nav style={s.tabs}>
            {[
              { key: 'products', icon: '▦', label: 'Products' },
              { key: 'cart',     icon: '◎', label: 'Cart'     },
              { key: 'orders',   icon: '◷', label: 'Orders'   },
            ].map(({ key, icon, label }) => (
              <button
                key={key}
                onClick={() => setView(key)}
                style={tabStyle(view === key)}
              >
                <span style={{ opacity: 0.7 }}>{icon}</span>
                {label}
                {key === 'cart' && cartCount > 0 && (
                  <span style={s.cartBadge}>{cartCount}</span>
                )}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* ── Content ── */}
      <main style={s.main}>
        {view === 'products' && (
          <ProductGrid onCartUpdate={refreshCartCount} addToast={addToast} />
        )}
        {view === 'cart' && (
          <Cart onCartUpdate={refreshCartCount} addToast={addToast} onViewChange={setView} />
        )}
        {view === 'orders' && (
          <Orders />
        )}
      </main>

      {/* ── Toasts ── */}
      <div style={s.toastContainer}>
        {toasts.map(t => (
          <div key={t.id} style={toastStyle(t.type)}>
            <span style={toastIcon(t.type)}>
              {t.type === 'success' ? '✓' : t.type === 'error' ? '✕' : 'ℹ'}
            </span>
            {t.message}
          </div>
        ))}
      </div>
    </div>
  )
}

/* ─── Styles ──────────────────────────────────────────────────────────────── */

const s = {
  nav: {
    position: 'sticky',
    top: 0,
    zIndex: 100,
    background: 'rgba(8,8,9,0.88)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    borderBottom: '1px solid rgba(255,255,255,0.06)',
  },
  navInner: {
    maxWidth: 1300,
    margin: '0 auto',
    padding: '0 1.75rem',
    height: 62,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brand: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  },
  brandMark: {
    fontSize: 20,
    color: '#f59e0b',
    lineHeight: 1,
  },
  brandName: {
    fontFamily: 'Playfair Display, serif',
    fontSize: 19,
    fontWeight: 600,
    color: '#f0f0f2',
    letterSpacing: '-0.02em',
  },
  workshopPill: {
    fontSize: 10,
    fontWeight: 600,
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    color: '#4b5563',
    paddingLeft: 12,
    borderLeft: '1px solid rgba(255,255,255,0.08)',
    marginLeft: 4,
  },
  tabs: {
    display: 'flex',
    gap: 4,
  },
  cartBadge: {
    background: '#f59e0b',
    color: '#080809',
    borderRadius: 100,
    fontSize: 10,
    fontWeight: 700,
    padding: '1px 6px',
    minWidth: 18,
    textAlign: 'center',
    lineHeight: '16px',
  },
  main: {
    maxWidth: 1300,
    margin: '0 auto',
    padding: '2.5rem 1.75rem 4rem',
  },
  toastContainer: {
    position: 'fixed',
    bottom: 24,
    right: 24,
    zIndex: 1000,
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
    pointerEvents: 'none',
  },
}

function tabStyle(active) {
  return {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    background: active ? 'rgba(245,158,11,0.1)' : 'transparent',
    border: active ? '1px solid rgba(245,158,11,0.25)' : '1px solid transparent',
    color: active ? '#f59e0b' : '#6b7280',
    padding: '7px 14px',
    borderRadius: 8,
    fontSize: 13,
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'all 0.15s',
  }
}

function toastStyle(type) {
  const map = {
    success: { bg: '#052e16', border: '#10b981' },
    error:   { bg: '#450a0a', border: '#ef4444' },
    info:    { bg: '#0c1a2e', border: '#3b82f6' },
  }
  const { bg, border } = map[type] || map.info
  return {
    background: bg,
    border: `1px solid ${border}`,
    color: '#f0f0f2',
    padding: '11px 16px',
    borderRadius: 10,
    fontSize: 13,
    fontWeight: 500,
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
    animation: 'slideIn 0.22s cubic-bezier(0.34,1.56,0.64,1)',
    minWidth: 220,
    pointerEvents: 'auto',
  }
}

function toastIcon(type) {
  const colors = { success: '#10b981', error: '#ef4444', info: '#3b82f6' }
  return {
    color: colors[type] || colors.info,
    fontWeight: 700,
    fontSize: 14,
    flexShrink: 0,
  }
}
