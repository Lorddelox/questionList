import { useContext, useEffect, useState } from "react"
import CategoryBtn from "../filterBtn/categoryBtn"
import "./filterBlock.css"
import useDebaunce from "../../helpers/useDebaunce";
import { AppContext } from "../../context/appContext";

const FilterBlock = ({ source, title, filterKey, isMultiple = true, type = "url", limit = 10 }) => {

    // useEffect(() => { console.log(setStateName) }, [setStateName])

    const [data, setData] = useState([]);
    const [currentSelected, setCurrentSelected] = useState([]);
    const debauncedValue = useDebaunce(currentSelected, 600);
    const { changeSelected, setCurrentPage } = useContext(AppContext);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    const [showAll, setShowAll] = useState(false);

    useEffect(() => {
        const controller = new AbortController();
        let ignore = false;

        const fetchData = async () => {
            setLoading(true);
            setError(null);
            try {
                const res = await fetch(`${source}`, { signal: controller.signal })
                const data = await res.json();

                if (!res.ok) {
                    throw new Error(`HTTP error! status: ${res.status}`);
                }
                if (!data.data || !Array.isArray(data.data)) {
                    throw new Error("API вернул не тот формат, который мы ждали");
                }
                if (!ignore) {
                    setData(data.data)
                }
            }
            catch (e) {
                if (e.name !== 'AbortError')
                    setError(e.message)
            }
            finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        }

        if (type === "url") {
            fetchData()
        }


        return () => {
            controller.abort();
            ignore = true
        };

    }, [source, type]);

    useEffect(() => {
        const resolvedData = type === "data" ? source : data
        console.log(resolvedData.length === 0 && !loading, resolvedData)
    }, [data, source])


    useEffect(() => {
        let result = debauncedValue;

        if (!isMultiple) {
            let totalValue = debauncedValue.length !== 0 ? [debauncedValue[debauncedValue.length - 1]] : [];
            result = totalValue.length !== 0 ? totalValue : []
        }
        changeSelected(filterKey, result);
        setCurrentPage(1);
    }, [debauncedValue]);



    const skillState = {
        selected: currentSelected,
        setSelected: setCurrentSelected,
        isMultiple: isMultiple
    };

    const resolvedData = type === "data" ? source : data

    const visibleData = showAll ? resolvedData : resolvedData.slice(0, limit)

    const handleShowBtnClick = () => {
        setShowAll(!showAll)
    }

    if (loading) {
        return (<>Загрузка...</>)
    }
    if (error) {
        return (<>Ошибка: {error}</>)
    }

    if (resolvedData.length === 0 && !loading)
        return null

    return (
        <>
            <div className="filter__block">
                <h4 className={`filter__title`}>{title}</h4>
                <div className={`filter__category`}>
                    {visibleData?.map(({ id, title }) => <CategoryBtn skillState={skillState} key={id} id={id} name={title} />)}
                </div>
                {resolvedData === limit ? <></>
                    : (<button className="filter__show-btn" onClick={handleShowBtnClick}>
                        {showAll ? "Скрыть" : "Показать все"}
                    </button>)}
            </div>
        </>
    )
}

export default FilterBlock