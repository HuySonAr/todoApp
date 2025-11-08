import React from 'react'

const ThemeToggle = ({theme, toggleTheme}) => {
    return(
        <>
            <div className="theme-toggle">
                <button onClick={toggleTheme} aria-label='Toggle dark mode'>
                    <i className={`fas ${theme === "dark" ? "fa-sun" : "fa-moon"}`}></i>
                </button>
            </div>
        </>
    )
}

export default ThemeToggle
