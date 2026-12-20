import './Taskbar.css'
import Clock from './Clock'

function Taskbar() {
    return (
        <div className="taskbar">
            <button className="start-button">Inicio</button>
            <Clock />
        </div>
    )
}

export default Taskbar