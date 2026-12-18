import { useNavigate } from "react-router"
import "./404Page.css"

const Page404 = () => {
    const navigate = useNavigate();
    return (
        <div className="page-not-found">
            <span className="page-not-found__text">Ошибка:404 Такой страницы не найдено</span>
            <button onClick={() => navigate(-1)} className="page-not-found__btn">Вернутся назад</button>
        </div>
    )
}

export default Page404