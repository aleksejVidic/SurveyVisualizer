import React from 'react'
import './Header.css'
export default function Header({ categories, handleChangeCategory, handleToggleDifficulty, changePieVisualization }) {
  return (
    <header>
      <h1 className='title'>Open Trivia Visualization</h1>
      <div className="settings">
        <select id='select' onChange={handleChangeCategory}>
          <option value="any">Any Category</option>
          {categories.map(cat => (
            <option key={cat.id} value={cat.id}>{cat.name}</option>
          ))}
        </select>

        <label style={{ marginLeft: "20px" }}>
             Group by difficulty
        </label>
        <input type="checkbox" onChange={handleToggleDifficulty} className="inputElement" />
        <label style={{ marginLeft: "20px" }}>
             Make a pie
        </label>
        <input type="checkbox" onChange={changePieVisualization} className="inputElement" />
      </div>
    </header>
  )
}
