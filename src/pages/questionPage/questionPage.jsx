import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router"
import ICONS from "../../ui/icons";
import BackNavBtn from "../../compenents/backNavBtn/backNavBtn";
import "./questionPage.css"
import defaultIMG from '/src/assets/defaultIMG.png';
import SkillItem from "../../compenents/skillItem/skillItem";
import QuestionMetaGroup from "../../compenents/questionMetaGroup/questionMetaGroup";



const QuestionPage = () => {
    const { id } = useParams();
    const [questionData, setQuestionData] = useState(null);
    const [loading, setLoading] = useState(null);
    const [error, setError] = useState(null);
    const navigate = useNavigate();
    const imageSrc = questionData?.imageSrc || defaultIMG;


    useEffect(() => {
        const fetchData = async () => {
            const controller = new AbortController();
            try {
                setLoading(true);
                const res = await fetch(`https://api.yeatwork.ru/questions/public-questions/${id}`,
                    { signal: controller.signal });
                if (!res.ok) {
                    throw new Error()
                }
                const data = await res.json();
                setQuestionData(data)
            }
            catch (e) {
                if (e.name !== "AbortError") {
                    setError(e.message)
                }
            }
            finally {
                setLoading(false)
            }

        }
        fetchData()
    }, []);

    useEffect(() => { console.log(questionData) }, [questionData])

    if (loading) {
        return (<>Загрузка</>)
    }

    if (error) {
        console.log(<>{error}</>)
    }

    //!!! TODO это костыль для создания страницы пожалуйста убери потом
    if (questionData === null) {
        return;
    }

    return (
        <>
            <BackNavBtn />
            <div className="container question-page__wrapper">
                <main className="question-page__main">
                    <section className="question-page__card question-page__title-card">
                        <div className="question-page__title-card-col question-page__title-card-thumb">
                            <img className="question-page__title-card-img"
                                src={imageSrc} />
                        </div>
                        <div className="question-page__title-card-col question-page__title-card-content">
                            <h3 className="question-page__title-card-title">
                                {questionData.title}
                            </h3>
                            <div className="question-page__title-card-desc">
                                {questionData.description}
                            </div>
                        </div>
                    </section>
                    <section className="question-page__card question-page__short-answer">
                        <h3 className="question-page__short-answer-title answer__title">
                            Краткий ответ
                        </h3>
                        <div className="question-page__short-answer-desc answer__desc">
                            {questionData.shortAnswer}
                        </div>
                    </section>
                    <section className="question-page__card question-page__long-answer">
                        <h3 className="question-page__long-answer-title answer__title">
                            Развёрнутый ответ
                        </h3>
                        <div className="question-page__long-answer-desc answer__desc">
                            {questionData.longAnswer}
                        </div>
                    </section>
                </main>
                <aside className="question-page__aside">
                    <div className="question-page__meta-card question-page__card">
                        <QuestionMetaGroup title={"Уровень"}>
                            <li className="question-page__stat">
                                <span className="question-page__stat-label">Cложность:</span>
                                <span className="question-page__stat-value">
                                    {questionData.complexity}
                                </span>
                            </li>
                            <li className="question-page__stat">
                                <span className="question-page__stat-label">Рейтинг:</span>
                                <span className="question-page__stat-value">
                                    {questionData.rate}
                                </span>
                            </li>
                        </QuestionMetaGroup>
                        <QuestionMetaGroup title={"Навыки"}>
                            {questionData.questionSkills.map((skill) =>
                                <SkillItem key={skill.id} skill={skill} />
                            )}
                        </QuestionMetaGroup>
                        <QuestionMetaGroup title={"Ключевые слова"}>
                            {questionData.questionTopics.map((topic) =>
                                <li key={topic.id} className="question-page__filter">
                                    <span className="question-page__filter-title">#{topic.title}</span>
                                </li>
                            )}
                        </QuestionMetaGroup>

                    </div>

                    <div className="question-page__info">
                    </div>

                </aside>
            </div>
        </>
    )
}

export default QuestionPage