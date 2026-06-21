import React, { useState, useMemo } from 'react'
import { tools, categories } from './data/tools'
import ToolCard from './components/ToolCard'
import SearchBar from './components/SearchBar'
import CategoryFilter from './components/CategoryFilter'

export default function App() {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState(null)

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return tools.filter(t => {
      const matchCat = activeCategory === null || t.category === activeCategory
      if (!matchCat) return false
      if (!q) return true
      return (
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.commands.some(c => c.cmd.toLowerCase().includes(q) || c.desc.toLowerCase().includes(q))
      )
    })
  }, [search, activeCategory])

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <div className="logo">
            <span className="logo-dragon">🐉</span>
            <div>
              <h1 className="site-title">hack-kali.org</h1>
              <p className="site-subtitle">Kali Linux Tool Reference &amp; Cheatsheet</p>
            </div>
          </div>
          <div className="stats">
            <span className="stat">{tools.length} <em>tools</em></span>
            <span className="stat-sep">/</span>
            <span className="stat">{categories.length} <em>categories</em></span>
          </div>
        </div>
        <div className="terminal-bar">
          <span className="tb-dot red" /><span className="tb-dot yellow" /><span className="tb-dot green" />
          <span className="tb-text">root@kali:~# ./cheatsheet --interactive</span>
        </div>
      </header>

      <div className="controls">
        <SearchBar value={search} onChange={setSearch} />
        <CategoryFilter categories={categories} active={activeCategory} onChange={setActiveCategory} />
      </div>

      <main className="main">
        {filtered.length === 0 ? (
          <div className="no-results">
            <span className="no-results-icon">⚠</span>
            <p>No tools found for <strong>"{search}"</strong></p>
            <button onClick={() => { setSearch(''); setActiveCategory(null) }}>Clear filters</button>
          </div>
        ) : (
          <div className="grid">
            {filtered.map(tool => (
              <ToolCard key={tool.name} tool={tool} />
            ))}
          </div>
        )}
      </main>

      <footer className="footer">
        <p>⚠ For authorized penetration testing and educational purposes only.</p>
        <p className="footer-sub">Always obtain written permission before testing systems you don't own.</p>
      </footer>
    </div>
  )
}
