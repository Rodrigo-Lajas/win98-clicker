import Window from './Window'
import { SKILLS } from '../skills'
import './SkillsWindow.css'

function SkillsWindow({ points, owned, onBuy, onClose }) {
    return (
        <Window title="Habilidades" onClose={onClose} left={520}>
            <div className="skills-points">Puntos: {points}</div>
            {SKILLS.map((skill) => (
                <div className="skill-item" key={skill.id}>
                    <div>
                        <strong>{skill.name}</strong>
                        <div>{skill.description}</div>
                    </div>
                    <button
                        className="skill-buy"
                        onClick={() => onBuy(skill)}
                        disabled={owned[skill.id] || points < skill.cost}
                    >
                        {owned[skill.id] ? 'Comprada' : `Comprar (${skill.cost})`}
                    </button>
                </div>
            ))}
        </Window>
    )
}

export default SkillsWindow