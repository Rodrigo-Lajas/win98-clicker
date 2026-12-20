import './Window.css'

function Window({ title, onClose, children, top = 80, left = 200 }) {
    return (
        <div className="window" style={{ top: top, left: left }}>
            <div className="window-titlebar">
                <span>{title}</span>
                <button className="window-close" onClick={onClose}>X</button>
            </div>
            <div className="window-content">
                {children}
            </div>
        </div>
    )
}

export default Window