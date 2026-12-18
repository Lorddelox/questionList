import { Children } from "react"
import "./questionMetaGroup.css"

const QuestionMetaGroup = ({ children, title }) => {

    if (Children.count(children) === 0) {
        return (
            <div className="question-page__meta-group">
                <h2 className="question-page__meta-title">
                    {title}:
                </h2>
                <div className="question-page__meta-empty">
                    В категории «{title}» пока нет элементов
                </div>
            </div>

        )
    }

    return (
        <div className="question-page__meta-group">
            <h2 className="question-page__meta-title">
                {title}:
            </h2>
            <ul className="question-page__meta-keywords-list">
                {children}
            </ul>
        </div>

    )
}

export default QuestionMetaGroup