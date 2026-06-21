import React from 'react'

export default function CategoryFilter({ categories, active, onChange }) {
  return (
    <div className="category-filter">
      <button
        className={`cat-btn ${active === null ? 'active' : ''}`}
        onClick={() => onChange(null)}
      >
        All
      </button>
      {categories.map(cat => (
        <button
          key={cat}
          className={`cat-btn ${active === cat ? 'active' : ''}`}
          onClick={() => onChange(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  )
}
