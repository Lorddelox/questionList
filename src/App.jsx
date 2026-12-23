
import MainBlock from "./compenents/mainBlock/mainBlock"
import "./styles/global.css"
import "./styles/reset.css"
import "./App.css"
import { useState } from "react"
import { AppContext } from "./context/appContext"
import FilterSection from "./compenents/filterSection/filterSection"
import { useSearchParams } from "react-router"



export const App = () => {

  const [searchParams,] = useSearchParams();

  const [searchTerm, setSearchTerm] = useState(() => searchParams.get("search"));
  const [currentPage, setCurrentPage] = useState(() => Number(searchParams.get("page")));
  const [totalPages, setTotalPages] = useState(0);



  const value = {
    searchTerm, setSearchTerm,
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

