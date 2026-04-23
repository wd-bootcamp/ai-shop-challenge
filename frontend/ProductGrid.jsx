import { useState, useEffect } from 'react'
import { API } from './App'

export default function ProductGrid({ onCartUpdate, addToast }) {
  const [products, setProducts]       = useState([])
  const [loading, setLoading]         = useState(true)
  const [category, setCategory]       = useState('All')
  const [addingId, setAddingId]       = useState(null)

  useEffect(() => {
    fetch(`${API}/products`)
      .then(r => r.json())
      .then(data => { setProducts(data); setLoading(false) })
      .catch(() => { addToast('Could not reach backend', 'error'); setLoading(false) })
  }, [])

  const categories = ['All', ...new Set(products.map(p => p.category))]
  const visible = category === 'All' ? products : products.filter(p => p.category === category)

  async function addToCart(product) {
    setAddingId(product.id)
    try {
      const res = await fetch(`${API}/cart/items`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId: product.id, quantity: 1 }),
      })
      if (res.ok) {
        await onCartUpdate()
        addToast(`${product.name} added to cart`)
      } else {
        addToast('Failed to add item', 'error')
      }
    } catch {
      addToast('Network error', 'error')
    } finally {
      setAddingId(null)
    }
  }

  return (
    <div>
      {/* Page header */}
      <div style={s.header}>
        <div>
          <h1 style={s.pageTitle}>Products</h1>
          <p style={s.pageSubtitle}>
            {loading ? 'Loading…' : `${products.length} items`}
          </p>
        </div>
      </div>

      {/* Category filter */}
      {!loading && (
        <div style={s.filterRow}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              style={filterBtn(cat === category)}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {/* Grid */}
      {loading ? (
        <div style={s.grid}>
          {Array.from({ length: 8 }, (_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : (
        <div style={s.grid}>
          {visible.map(p => (
            <ProductCard
              key={p.id}
              product={p}
              adding={addingId === p.id}
              onAdd={() => addToCart(p)}
            />
          ))}
        </div>
      )}
    </div>
  )
}

/* ─── Product Card ─────────────────────────────────────────────────────────── */

function ProductCard({ product, adding, onAdd }) {
  const [hovered, setHovered] = useState(false)
  const inStock = product.stock > 0

  return (
    <div
      style={cardStyle(hovered)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Emoji */}
      <div style={s.emojiWrap}>{product.emoji}</div>

      {/* Category tag */}
      <span style={s.catTag}>{product.category}</span>

      {/* Name + description */}
      <h3 style={s.productName}>{product.name}</h3>
      <p style={s.productDesc}>{product.description}</p>

      {/* Price + stock row */}
      <div style={s.priceRow}>
        <span style={s.price}>€{parseFloat(product.price).toFixed(2)}</span>
        <span style={stockBadge(inStock)}>
          {inStock ? `${product.stock} left` : 'Sold out'}
        </span>
      </div>

      {/* Add to cart button */}
      <button
        onClick={inStock && !adding ? onAdd : undefined}
        disabled={!inStock || adding}
        style={addBtnStyle(inStock && !adding)}
      >
        {adding ? <Spinner /> : inStock ? '+ Add to Cart' : 'Out of Stock'}
      </button>
    </div>
  )
}

/* ─── Skeleton ─────────────────────────────────────────────────────────────── */

function SkeletonCard() {
  return (
    <div style={s.skeleton}>
      <div style={s.skeletonEmoji} />
      <div style={{ ...s.skeletonLine, width: '55%', height: 10 }} />
      <div style={{ ...s.skeletonLine, width: '85%', height: 16, marginTop: 4 }} />
      <div style={{ ...s.skeletonLine, width: '100%', height: 10 }} />
      <div style={{ ...s.skeletonLine, width: '75%', height: 10 }} />
    </div>
  )
}

function Spinner() {
  return (
    <span style={{
      display: 'inline-block',
      width: 12, height: 12,
      border: '2px solid rgba(245,158,11,0.3)',
      borderTopColor: '#f59e0b',
      borderRadius: '50%',
      animation: 'spin 0.6s linear infinite',
    }} />
  )
}

/* ─── Styles ──────────────────────────────────────────────────────────────── */

const s = {
  header: {
    marginBottom: '1.75rem',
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
  filterRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: '2rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))',
    gap: '1.1rem',
  },
  emojiWrap: {
    fontSize: 44,
    lineHeight: 1,
    marginBottom: 10,
  },
  catTag: {
    display: 'inline-block',
    background: 'rgba(245,158,11,0.08)',
    color: '#d97706',
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    padding: '3px 8px',
    borderRadius: 4,
    marginBottom: 8,
    border: '1px solid rgba(245,158,11,0.15)',
  },
  productName: {
    fontSize: 15,
    fontWeight: 600,
    color: '#f0f0f2',
    letterSpacing: '-0.015em',
    lineHeight: 1.35,
    marginBottom: 6,
  },
  productDesc: {
    fontSize: 12,
    color: '#4b5563',
    lineHeight: 1.65,
    flex: 1,
    marginBottom: 14,
  },
  priceRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  price: {
    fontFamily: 'Playfair Display, serif',
    fontSize: 22,
    fontWeight: 600,
    color: '#f0f0f2',
    letterSpacing: '-0.03em',
  },
  skeleton: {
    background: '#111114',
    border: '1px solid rgba(255,255,255,0.05)',
    borderRadius: 16,
    padding: '1.5rem',
    height: 290,
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
  },
  skeletonEmoji: {
    width: 48,
    height: 48,
    background: '#1c1c20',
    borderRadius: 10,
    marginBottom: 6,
  },
  skeletonLine: {
    background: '#1c1c20',
    borderRadius: 4,
    animation: 'pulse 1.6s ease-in-out infinite',
  },
}

function cardStyle(hovered) {
  return {
    background: hovered ? '#14141a' : '#0e0e12',
    border: `1px solid ${hovered ? 'rgba(245,158,11,0.18)' : 'rgba(255,255,255,0.05)'}`,
    borderRadius: 16,
    padding: '1.5rem',
    display: 'flex',
    flexDirection: 'column',
    transition: 'all 0.18s',
    transform: hovered ? 'translateY(-3px)' : 'none',
    boxShadow: hovered ? '0 16px 48px rgba(0,0,0,0.45)' : 'none',
    cursor: 'default',
  }
}

function filterBtn(active) {
  return {
    background: active ? '#f59e0b' : 'rgba(255,255,255,0.04)',
    color: active ? '#080809' : '#6b7280',
    border: active ? 'none' : '1px solid rgba(255,255,255,0.07)',
    padding: '5px 14px',
    borderRadius: 100,
    fontSize: 12,
    fontWeight: active ? 700 : 500,
    cursor: 'pointer',
    transition: 'all 0.15s',
  }
}

function stockBadge(inStock) {
  return {
    fontSize: 11,
    fontWeight: 600,
    color: inStock ? '#10b981' : '#6b7280',
    background: inStock ? 'rgba(16,185,129,0.09)' : 'rgba(255,255,255,0.04)',
    border: `1px solid ${inStock ? 'rgba(16,185,129,0.2)' : 'rgba(255,255,255,0.06)'}`,
    padding: '3px 8px',
    borderRadius: 5,
  }
}

function addBtnStyle(enabled) {
  return {
    background: enabled ? 'rgba(245,158,11,0.1)' : 'rgba(255,255,255,0.03)',
    border: `1px solid ${enabled ? 'rgba(245,158,11,0.28)' : 'rgba(255,255,255,0.05)'}`,
    color: enabled ? '#f59e0b' : '#374151',
    padding: '10px',
    borderRadius: 10,
    fontSize: 13,
    fontWeight: 600,
    cursor: enabled ? 'pointer' : 'not-allowed',
    transition: 'all 0.15s',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: 'auto',
  }
}
