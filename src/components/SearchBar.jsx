import React from 'react'

export default function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar">
      <span className="search-icon">⌕</span>
      <input
        type="text"
        placeholder="Search tools, commands, descriptions..."
        value={value}
        onChange={e => onChange(e.target.value)}
        autoFocus
      />
      {value && (
        <button className="clear-btn" onClick={() => onChange('')}>✕</button>
      )}
    </div>
  )
}
