

import "./filterBtn.css"

const FilterBtn = ({ name, id, skillState }) => {


    const { selected, setSelected, isMultiple } = skillState;
    const data = isMultiple ? selected : selected.join(",")
    const isSelected = data.includes(id);

    const handleClick = () => {
        console.log(String(id))
        if (!isMultiple) {
            return isSelected ? setSelected([]) : setSelected([id])
        }


        return isSelected ?
            setSelected((prev) => prev.filter((item) => item !== id)) :
            setSelected((prev) => [...prev, id])
    }

    return (
        <button className={`category__btn ${isSelected
            ? "category__btn--active" : ""}`} onClick={handleClick} aria-pressed={isSelected}>
            {name}
        </button>
    )
}

export default FilterBtn