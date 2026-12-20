import { useState, useEffect } from 'react'
import './Clock.css'

function Clock() {
    const [time, setTime] = useState(new Date())

    useEffect(() => {
        const id = setInterval(() => setTime(new Date()), 1000)
        return () => clearInterval(id)
    }, [])

    return (
        <div className="clock">
            {time.toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' })}
        </div>
    )
}

export default Clock