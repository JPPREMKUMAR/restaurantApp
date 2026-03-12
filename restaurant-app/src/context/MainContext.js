import { createContext, useState, useEffect } from 'react'
const MainContext = createContext({})

export const MainContextProvide = props => {
    const [cartList, setCartList] = useState([])


    useEffect(() => {
        const getCartList = localStorage.getItem("cartList")
        //console.log(getCartList)
        if (getCartList !== null) {
            const parseList = JSON.parse(getCartList)
            //console.log(parseList)
            setCartList(parseList)
        }

        console.log("cart List is Updated")
    }, [])

    const getTotalQuantity = () => {
        console.log(cartList)
        let count = 0
        if (cartList.length > 0) {
            cartList.map((item) => count += item.quantity)
        }
        return count
    }


    return (
        <MainContext.Provider
            value={{
                name: 'Premkumar', cartList, setCartList, getTotalQuantity
            }}
        >
            {props.children}
        </MainContext.Provider>
    )
}

export default MainContext
