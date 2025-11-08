import React from 'react'

const StatItem = ({label, count}) => {
    return(
        <>
            <div className="stat-item">
                <span className="stat-count">{count}</span>
                <span className="stat-label">{label}</span>
            </div>
        </>
    )
}

export default StatItem
