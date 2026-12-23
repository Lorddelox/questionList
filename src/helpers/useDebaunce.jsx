import { useEffect, useRef, useState } from "react"

const useDebaunce = (state, delay) => {
    const [debauncedState, setDebauncedState] = useState(state)
    const timerId = useRef(null);
    const serialized = JSON.stringify(state);

    // console.log(serialized, state, filterKey)

    useEffect(() => {
        console.log('debaunce')
        clearTimeout(timerId.current)
        timerId.current = setTimeout(() => {
            setDebauncedState(state)
        }, delay)

        return () => clearTimeout(timerId.current)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [serialized, delay])
    return debauncedState
}

export default useDebaunce