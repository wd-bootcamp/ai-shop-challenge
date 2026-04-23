import { useState, useEffect, useCallback } from 'react'
import { API } from './App'

export default function Cart({ onCartUpdate, addToast, onViewChange }) {
  const [cart, setCart]       = useState({ items: [], total: 0, itemCount: 0 })
  const [loading, setLoading] = useState(true)
  const [name, setName]       = useState('')
  const [email, setEmail]     = useState('')
  const [street, setStreet]   = useState('')
  const [city, setCity]       = useState('')
  const [zip, setZip]         = useState('')
  const [country, setCountry] = useState('')
  const [placing, setPlacing] = useState(false)

  const loadCart = useCallback(async () => {
    try {
      const res = await fetch(`${API}/cart`)
      setCart(await res.json())
    } catch {
      addToast('Could not load cart', 'error')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { loadCart() }, [loadCart])

  async function removeItem(productId, productName) {
    await fetch(`${API}/cart/items/${productId}`, { method: 'DELETE' })
    addToast(`${productName} removed`, 'info')
    loadCart()
    onCartUpdate()
  }

  async function clearCart() {
    await fetch(`${API}/cart`, { method: 'DELETE' })
    addToast('Cart cleared', 'info')
    loadCart()
    onCartUpdate()
  }

  async function placeOrder() {
    if (!name.trim() || !email.trim()) {
      addToast('Name and email are required', 'error')
      return
    }
    if (!street.trim() || !city.trim() || !zip.trim()) {
      addToast('Please fill in your delivery address', 'error')
      return
    }
    setPlacing(true)
    try {
      const res = await fetch(`${API}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: name.trim(),
          customerEmail: email.trim(),
          street: street.trim(),
          city: city.trim(),
          zip: zip.trim(),
          country: country.trim(),
        }),
      })
      if (res.ok) {
        const order = await res.json()
        addToast(`Order #${order.id} confirmed! Thanks, ${order.customerName}!`)
        setName('')
        setEmail('')
        setStreet('')
        setCity('')
        setZip('')
        setCountry('')
        loadCart()
        onCartUpdate()
        setTimeout(() => onViewChange('orders'), 1000)
      } else {
        addToast('Checkout failed — cart may be empty', 'error')
      }
    } catch {
      addToast('Network error', 'error')
    } finally {
      setPlacing(false)
    }
  }

  if (loading) return <div style={s.loadingMsg}>Loading cart…</div>

  const items = cart.items || []

  return (
    <div>
      <div style={s.header}>
        <h1 style={s.pageTitle}>Shopping Cart</h1>
        <p style={s.pageSubtitle}>
          {items.length === 0 ? 'Empty' : `${cart.itemCount} item${cart.itemCount !== 1 ? 's' : ''}`}
        </p>
      </div>

      {items.length === 0 ? (
        <EmptyCart onBrowse={() => onViewChange('products')} />
      ) : (
        <div style={s.layout}>
          {/* Left — item list */}
          <div>
            <div style={s.itemList}>
              {items.map(item => (
                <CartItemRow
                  key={item.product.id}
                  item={item}
                  onRemove={() => removeItem(item.product.id, item.product.name)}
                />
              ))}
            </div>
            <button onClick={clearCart} style={s.clearBtn}>Clear cart</button>
          </div>

          {/* Right — summary + checkout */}
          <div style={s.sidebar}>
            {/* Order summary */}
            <div style={s.summaryCard}>
              <h3 style={s.summaryTitle}>Order Summary</h3>
              <div style={s.summaryLines}>
                {items.map(item => (
                  <div key={item.product.id} style={s.summaryLine}>
                    <span style={{ color: '#6b7280' }}>
                      {item.product.emoji} {item.product.name} ×{item.quantity}
                    </span>
                    <span>€{parseFloat(item.subtotal).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div style={s.summaryTotal}>
                <span>Total</span>
                <span>€{parseFloat(cart.total || 0).toFixed(2)}</span>
              </div>
            </div>

            {/* Checkout form */}
            <div style={s.checkoutCard}>
              <h3 style={s.formTitle}>Checkout</h3>

              <Field label="Full Name">
                <input
                  style={s.input}
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="Jane Doe"
                  onFocus={e => (e.target.style.borderColor = 'rgba(245,158,11,0.45)')}
                  onBlur={e  => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')}
                />
              </Field>

              <Field label="Email Address">
                <input
                  style={s.input}
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="jane@example.com"
                  onFocus={e => (e.target.style.borderColor = 'rgba(245,158,11,0.45)')}
                  onBlur={e  => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')}
                />
              </Field>

              <div style={s.sectionDivider} />

              <Field label="Street Address">
                <input
                  style={s.input}
                  value={street}
                  onChange={e => setStreet(e.target.value)}
                  placeholder="Musterstraße 42"
                  onFocus={e => (e.target.style.borderColor = 'rgba(245,158,11,0.45)')}
                  onBlur={e  => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')}
                />
              </Field>

              <div style={s.addressRow}>
                <Field label="ZIP Code">
                  <input
                    style={s.input}
                    value={zip}
                    onChange={e => setZip(e.target.value)}
                    placeholder="10115"
                    onFocus={e => (e.target.style.borderColor = 'rgba(245,158,11,0.45)')}
                    onBlur={e  => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')}
                  />
                </Field>
                <Field label="City">
                  <input
                    style={s.input}
                    value={city}
                    onChange={e => setCity(e.target.value)}
                    placeholder="Berlin"
                    onFocus={e => (e.target.style.borderColor = 'rgba(245,158,11,0.45)')}
                    onBlur={e  => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')}
                  />
                </Field>
              </div>

              <Field label="Country">
                <input
                  style={s.input}
                  value={country}
                  onChange={e => setCountry(e.target.value)}
                  placeholder="Germany"
                  onFocus={e => (e.target.style.borderColor = 'rgba(245,158,11,0.45)')}
                  onBlur={e  => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')}
                />
              </Field>

              <button
                onClick={placeOrder}
                disabled={placing}
                style={orderBtnStyle(placing)}
              >
                {placing ? 'Processing…' : 'Place Order →'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

/* ─── Sub-components ──────────────────────────────────────────────────────── */

function CartItemRow({ item, onRemove }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      style={itemRowStyle(hovered)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <span style={{ fontSize: 30, flexShrink: 0 }}>{item.product.emoji}</span>
      <div style={{ flex: 1 }}>
        <div style={s.itemName}>{item.product.name}</div>
        <div style={s.itemMeta}>
          €{parseFloat(item.product.price).toFixed(2)} × {item.quantity}
        </div>
      </div>
      <div style={s.itemSubtotal}>€{parseFloat(item.subtotal).toFixed(2)}</div>
      <button
        onClick={onRemove}
        style={removeStyle(hovered)}
        title="Remove"
      >
        ×
      </button>
    </div>
  )
}

function EmptyCart({ onBrowse }) {
  return (
    <div style={s.emptyState}>
      <div style={s.emptyIcon}>◎</div>
      <p style={s.emptyText}>Your cart is empty</p>
      <button onClick={onBrowse} style={s.browseBtn}>Browse Products →</button>
    </div>
  )
}

function Field({ label, children }) {
  return (
    <div style={{ marginBottom: '1rem' }}>
      <label style={s.label}>{label}</label>
      {children}
    </div>
  )
}

/* ─── Styles ──────────────────────────────────────────────────────────────── */

const s = {
  loadingMsg: {
    color: '#4b5563',
    textAlign: 'center',
    padding: '4rem',
    fontSize: 14,
  },
  header: {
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
  layout: {
    display: 'grid',
    gridTemplateColumns: '1fr 340px',
    gap: '2rem',
    alignItems: 'start',
  },
  itemList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
    marginBottom: 12,
  },
  itemName: {
    fontSize: 14,
    fontWeight: 600,
    color: '#e5e7eb',
    marginBottom: 3,
  },
  itemMeta: {
    fontSize: 12,
    color: '#4b5563',
  },
  itemSubtotal: {
    fontFamily: 'Playfair Display, serif',
    fontSize: 16,
    fontWeight: 600,
    color: '#d1d5db',
    flexShrink: 0,
  },
  clearBtn: {
    background: 'none',
    border: 'none',
    color: '#ef4444',
    fontSize: 12,
    fontWeight: 600,
    cursor: 'pointer',
    padding: '4px 0',
    textDecoration: 'underline',
    textUnderlineOffset: 3,
  },
  sidebar: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    position: 'sticky',
    top: 78,
  },
  summaryCard: {
    background: '#0e0e12',
    border: '1px solid rgba(255,255,255,0.06)',
    borderRadius: 14,
    padding: '1.25rem',
  },
  summaryTitle: {
    fontSize: 13,
    fontWeight: 600,
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
    color: '#6b7280',
    marginBottom: '1rem',
  },
  summaryLines: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
    marginBottom: '1rem',
  },
  summaryLine: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: 13,
    color: '#9ca3af',
  },
  summaryTotal: {
    display: 'flex',
    justifyContent: 'space-between',
    borderTop: '1px solid rgba(255,255,255,0.06)',
    paddingTop: '1rem',
    fontFamily: 'Playfair Display, serif',
    fontSize: 22,
    fontWeight: 600,
    color: '#f0f0f2',
    letterSpacing: '-0.02em',
  },
  checkoutCard: {
    background: '#0e0e12',
    border: '1px solid rgba(255,255,255,0.06)',
    borderRadius: 14,
    padding: '1.5rem',
  },
  formTitle: {
    fontSize: 15,
    fontWeight: 600,
    color: '#f0f0f2',
    marginBottom: '1.25rem',
  },
  label: {
    display: 'block',
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: '0.07em',
    textTransform: 'uppercase',
    color: '#4b5563',
    marginBottom: 6,
  },
  input: {
    width: '100%',
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: 9,
    padding: '10px 12px',
    color: '#f0f0f2',
    fontSize: 14,
    outline: 'none',
    transition: 'border-color 0.15s',
  },
  sectionDivider: {
    borderTop: '1px solid rgba(255,255,255,0.06)',
    marginBottom: '1rem',
  },
  addressRow: {
    display: 'grid',
    gridTemplateColumns: '100px 1fr',
    gap: '0.75rem',
  },
  emptyState: {
    textAlign: 'center',
    padding: '6rem 2rem',
  },
  emptyIcon: {
    fontSize: 72,
    color: '#1c1c22',
    marginBottom: 20,
  },
  emptyText: {
    color: '#374151',
    fontSize: 15,
    marginBottom: 20,
  },
  browseBtn: {
    background: 'rgba(245,158,11,0.1)',
    border: '1px solid rgba(245,158,11,0.25)',
    color: '#f59e0b',
    padding: '10px 24px',
    borderRadius: 10,
    fontSize: 13,
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.15s',
  },
}

function itemRowStyle(hovered) {
  return {
    display: 'flex',
    alignItems: 'center',
    gap: 14,
    padding: '14px 16px',
    background: hovered ? '#141418' : '#0e0e12',
    borderRadius: 12,
    border: '1px solid rgba(255,255,255,0.04)',
    transition: 'background 0.15s',
  }
}

function removeStyle(hovered) {
  return {
    background: 'none',
    border: 'none',
    color: hovered ? '#ef4444' : '#374151',
    fontSize: 22,
    lineHeight: 1,
    cursor: 'pointer',
    padding: '0 2px',
    transition: 'color 0.15s',
    flexShrink: 0,
  }
}

function orderBtnStyle(loading) {
  return {
    width: '100%',
    background: loading ? 'rgba(245,158,11,0.08)' : '#f59e0b',
    border: loading ? '1px solid rgba(245,158,11,0.2)' : 'none',
    color: loading ? '#d97706' : '#080809',
    padding: '12px',
    borderRadius: 10,
    fontSize: 14,
    fontWeight: 700,
    cursor: loading ? 'not-allowed' : 'pointer',
    transition: 'all 0.15s',
    letterSpacing: '0.01em',
  }
}
