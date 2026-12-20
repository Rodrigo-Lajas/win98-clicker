import './DesktopIcon.css'

function DesktopIcon({ emoji, label, onOpen }) {
    return (
        <div className="desktop-icon" onDoubleClick={onOpen}>
            <div className="desktop-icon-image">{emoji}</div>
            <span>{label}</span>
        </div>
    )
}

export default DesktopIcon