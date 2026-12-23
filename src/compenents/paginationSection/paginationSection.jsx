
import ICONS from "../../ui/icons"
import paginaiton from "../../helpers/pagination";
import { useSearchParams } from "react-router";

const PaginationSection = ({ totalPages }) => {
    const [searchParams, setSearchParams] = useSearchParams();
    const currentPage = Number(searchParams.get("page"));
    if (!totalPages) return;

    const paginationItems = paginaiton(totalPages, currentPage);
    const handleClick = (index) => {
        setSearchParams({ page: index })
    }
    return (
        <div className="questions__list-pagination pagination" >
            {
                paginationItems.map((page, index) => {
                    if (typeof (page) === "number")
                        return (
                            <button key={index} onClick={() => handleClick(page)}
                                className={`pagination__btn ${page === currentPage ? "pagination__btn--active" : ""}`}
                                aria-current={page === currentPage ? "page" : undefined}>
                                {page}
                            </button>
                        )
                    else
                        return (<div key={`ellipsis-${index}`}>{ICONS.ellipsis}</div>)
                })
            }
        </div>
    )
}

export default PaginationSection