import { useState } from "react"
import ICONS from "../../ui/icons"

const SkillItem = ({ skill }) => {
    const [error, setError] = useState(false)

    return (
        <li className="question-page__skill">
            {error ? (ICONS.defaultIcon) : (<img src={skill.imageSrc} alt={skill.title} className="question-page__skill-img"
                onError={() => setError(true)} />)}
            <span className="question-page__skill-title">{skill.title}</span>
        </li>
    )
}

// FIXME КРЧ ТУТ IMG ссылка есть но по ней ничего нет надо бы исправить
export default SkillItem