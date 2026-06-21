import React, { useState } from 'react'

const categoryColors = {
  'Reconnaissance': '#00ff41',
  'Web Exploitation': '#ff6b35',
  'Password Attacks': '#ff2d55',
  'Wireless': '#bf5af2',
  'Exploitation': '#ff9f0a',
  'Post-Exploitation': '#30d158',
}

export default function ToolCard({ tool }) {
  const [copied, setCopied] = useState(null)

  const copyCmd = (cmd, idx) => {
    navigator.clipboard.writeText(cmd).then(() => {
      setCopied(idx)
      setTimeout(() => setCopied(null), 1500)
    })
  }

  const color = categoryColors[tool.category] || '#00ff41'

  return (
    <div className="tool-card">
      <div className="tool-header">
        <div className="tool-title">
          <span className="tool-prompt">$</span>
          <h2 className="tool-name">{tool.name}</h2>
        </div>
        <span className="cat-badge" style={{ borderColor: color, color }}>
          {tool.category}
        </span>
      </div>
      <p className="tool-desc">{tool.description}</p>
      <div className="commands-list">
        {tool.commands.map((c, i) => (
          <div key={i} className="command-item">
            <div className="command-row">
              <code className="command-code">{c.cmd}</code>
              <button
                className={`copy-btn ${copied === i ? 'copied' : ''}`}
                onClick={() => copyCmd(c.cmd, i)}
                title="Copy command"
              >
                {copied === i ? '✓' : '⎘'}
              </button>
            </div>
            <span className="command-desc"># {c.desc}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
