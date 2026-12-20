
import MainBlock from "./compenents/mainBlock/mainBlock"
import "./styles/global.css"
import "./styles/reset.css"
import "./App.css"
import { useCallback, useEffect, useState } from "react"
import { AppContext } from "./context/appContext"
import FilterSection from "./compenents/filterSection/filterSection"
import { useSearchParams } from "react-router"
import createQueryParams from "./helpers/createQueryParams"


const EMPTY_SELECTED = {
  specializationId: [],
  skills: [],
  complexity: [],
  rate: [],
  status: [],
};

const parseSelectedFromUrl = (search = window.location.search) => {
  const params = new URLSearchParams(search);
  const result = { ...EMPTY_SELECTED };

  Object.keys(EMPTY_SELECTED).forEach((key) => {
    const raw = params.get(key);
    if (raw) {
      result[key] = raw.split(",");
    }
  });

  return result;
};



export const App = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [selected, setSelected] = useState(() => parseSelectedFromUrl(searchParams));

  useEffect(() => {
    setSearchParams(selected);
  }, [selected]);

  const changeSelected = useCallback((key, value) => {

    setSelected((prev) => {

      let preparedSelected = prev;
      if (key === "specializationId") {
        preparedSelected = Object.fromEntries(Object.entries(prev).map(([filterKey,]) => [filterKey, []]))
      }
      const next = { ...preparedSelected, [key]: value };

      return next;
    })
  }, [])

  const value = {
    searchTerm, setSearchTerm,
    selected, changeSelected,
    currentPage, setCurrentPage,
    totalPages, setTotalPages
  }


  return (
    <AppContext.Provider value={value}>
      <div className="wrapper container">
        <MainBlock />
        <FilterSection />
      </div>
    </AppContext.Provider>
  )
}


export default App

