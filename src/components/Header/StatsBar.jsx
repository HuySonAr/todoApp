import React from 'react'
import StatItem from './StatItem'

const StatsBar = ({total, completed, pending}) => {
    return(
        <>
            <div className="stats-bar">
                <StatItem label={"Total"} count={total} />
                <StatItem label={"Completed"} count={completed}/>
                <StatItem label={"Pending"} count={pending}/>
            </div>
        </>
    )   
}

export default StatsBar
