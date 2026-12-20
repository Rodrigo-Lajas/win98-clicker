import { useState, useEffect } from 'react'
import './Desktop.css'
import Taskbar from './Taskbar'
import DesktopIcon from './DesktopIcon'
import ClickerWindow from './ClickerWindow'
import SkillsWindow from './SkillsWindow'

const DRAIN_AMOUNT = 1
const DRAIN_INTERVAL = 1000
const DRAIN_REDUCTION = 500
const BONUS_EVERY = 10

function Desktop() {
    const [clickerOpen, setClickerOpen] = useState(false)
    const [skillsOpen, setSkillsOpen] = useState(false)
    const [points, setPoints] = useState(0)
    const [owned, setOwned] = useState({
        doubleClick: false,
        bonusClick: false,
        tripleClick: false,
    })
    const [clicks, setClicks] = useState(0)

    const pointsPerClick = owned.doubleClick ? 2 : 1

    const skillsOwned = Object.values(owned).filter(Boolean).length
    const drainInterval = Math.max(500, DRAIN_INTERVAL - skillsOwned * DRAIN_REDUCTION)

    useEffect(() => {
        if (!owned.autoClick) return
        const id = setInterval(() => setPoints((p) => p + 1), 1000)
        return () => clearInterval(id)
    }, [owned.autoClick])

    useEffect(() => {
        const id = setInterval(() => {
            setPoints((p) => Math.max(0, p - DRAIN_AMOUNT))
        }, drainInterval)
        return () => clearInterval(id)
    }, [drainInterval])

    function handleClick() {
        const newClicks = clicks + 1
        setClicks(newClicks)
        const isBonus = owned.bonusClick && newClicks % BONUS_EVERY === 0
        const gain = isBonus ? pointsPerClick * 10 : pointsPerClick
        setPoints((p) => p + gain)
    }

    function buySkill(skill) {
        if (owned[skill.id] || points < skill.cost) return
        setPoints(points - skill.cost)
        setOwned({ ...owned, [skill.id]: true })
    }

    return (
        <div className="desktop">
            <div className="icons-area">
                <DesktopIcon
                    emoji="🖱️"
                    label="Clicker.exe"
                    onOpen={() => setClickerOpen(true)}
                />
                <DesktopIcon
                    emoji="📁"
                    label="Habilidades"
                    onOpen={() => setSkillsOpen(true)}
                />
            </div>

            {clickerOpen && (
                <ClickerWindow
                    points={points}
                    onClickButton={handleClick}
                    onClose={() => setClickerOpen(false)}
                />
            )}

            {skillsOpen && (
                <SkillsWindow
                    points={points}
                    owned={owned}
                    onBuy={buySkill}
                    onClose={() => setSkillsOpen(false)}
                />
            )}

            <Taskbar />
        </div>
    )
}

export default Desktop