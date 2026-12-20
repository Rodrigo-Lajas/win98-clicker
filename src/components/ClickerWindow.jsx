import Window from './Window'
import './ClickerWindow.css'

function ClickerWindow({ points, onClickButton, onClose }) {
    return (
        <Window title="Clicker.exe" onClose={onClose}>
            <div className="clicker-points">Puntos: {points}</div>
            <button className="clicker-button" onClick={onClickButton}>
                CLIC
            </button>
        </Window>
    )
}

export default ClickerWindow