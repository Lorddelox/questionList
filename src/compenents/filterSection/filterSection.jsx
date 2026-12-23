import "./filterSection.css"
import FilterBlock from "../filterBlock/filterBlock"
import { staticData } from "../../helpers/staticData"
import { useSearchParams } from "react-router"
import QuestionSearch from "../questionSearch/questionSearch"

const FilterSection = () => {
    const [searchParams,] = useSearchParams();

    const specializationId = searchParams.get("specializationId")



    return (
        <aside className="aside block">
            <QuestionSearch />
            <FilterBlock title={"Специализация"}
                source={`https://api.yeatwork.ru/specializations?limit=100000`} filterKey={"specializationId"} isMultiple={false} />
            {specializationId ?
                <>
                    <FilterBlock key={"skills"} title={"Навыки"}
                        source={`https://api.yeatwork.ru/skills?specializations=${specializationId}&limit=100`}
                        filterKey={"skills"} />
                    {staticData.map(({ title, source, filterKey, isMultiple, type }) =>
                        <FilterBlock key={filterKey} title={title} source={source}
                            filterKey={filterKey} isMultiple={isMultiple} type={type} />)}
                </>
                :
                (<></>)
            }

        </aside>
    )
}




export default FilterSection


