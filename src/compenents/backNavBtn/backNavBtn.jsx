
import { useNavigate } from "react-router"
import ICONS from "../../ui/icons";
import "./backNavBtn.css"
const BackNavBtn = () => {
    const navigate = useNavigate();
    return (
        <div className="container">
            <button className="back__btn" type="button" onClick={() => navigate(-1)}
                aria-label="Вернуться на предыдущую страницу">
                <div className="back__btn-icon" aria-hidden={true}>{ICONS.arrowLeft}</div>
                <span>Назад</span>
            </button>
        </div>
    )
}

export default BackNavBtn