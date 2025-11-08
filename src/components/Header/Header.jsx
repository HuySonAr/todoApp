import React from 'react'
import HeaderTitle from './HeaderTitle'
import ThemeToggle from './ThemeToggle'
import StatsBar from './StatsBar'

const Header = ({total, completed, pending, theme, toggleTheme}) => {
    return(
        <>
            <header className="app-header">
                <div className="header-content">
                    <HeaderTitle />
                    <ThemeToggle theme={theme} toggleTheme={toggleTheme}/>
                </div>
                <StatsBar total={total} completed={completed} pending={pending}/>
            </header>
        </>
    )
}

export default Header
