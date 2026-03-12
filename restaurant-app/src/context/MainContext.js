import { createContext } from 'react'
const MainContext = createContext({})

export const MainContextProvide = props => {
    return (
        <MainContext.Provider
            value={{
                name: 'Premkumar',
            }}
        >
            {props.children}
        </MainContext.Provider>
    )
}

export default MainContext
