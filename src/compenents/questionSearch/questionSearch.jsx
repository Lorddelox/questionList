import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import useDebaunce from "../../helpers/useDebaunce";

const QuestionSearch = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [inputValue, setInputValue] = useState(() => searchParams.get("search") || "");
    const debouncedValue = useDebaunce(inputValue, 500);

    useEffect(() => {
        const currentValue = debouncedValue.toLowerCase().trim();
        if (debouncedValue === searchParams.get('search')) return;
        setSearchParams((prev) => {
            const next = new URLSearchParams(prev);
            if (currentValue === "") {
                next.delete("search")
            }
            else {
                next.set("search", currentValue)
            }
            next.set("page", 1)
            return next;
        });

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [debouncedValue]);

    const handleSearchChange = (e) => {
        setInputValue(e.target.value);
    }

    return (
        <>
            <label htmlFor="search">Поиск</label>
            <input type="text" value={inputValue} onChange={handleSearchChange} id="search" />
        </>
    )
}

export default QuestionSearch