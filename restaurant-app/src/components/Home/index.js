import { useState, useEffect, useContext } from 'react'
import MainContext from "../../context/MainContext"
import axios from 'axios'
import { TailSpin } from 'react-loader-spinner'

import './index.css'


const Home = () => {
    const { cartList, setCartList } = useContext(MainContext)
    const [isLoader, setIsLoader] = useState(true)
    const [restaurantDetails, setRestaurantDetails] = useState({})
    const [activeMenuCategoryId, setActiveMenuCategoryId] = useState('')
    const [activeCategoryDishes, setActiveCategoryDishes] = useState([])





    const getRestaurantDetails = async () => {
        try {
            const response = await axios.get(
                'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details',
            )
            //console.log(response)
            const data = await response.data
            //console.log(data)
            const restaurantData = data.map(item => ({
                branchName: item.branch_name,
                nexturl: item.nexturl,
                restaurantId: item.restaurant_id,
                restaurantName: item.restaurant_name,
                tableId: item.table_id,
                tableMenuList: item.table_menu_list,
                tableName: item.table_name,
            }))

            setRestaurantDetails(restaurantData[0])
            //console.log(restaurantData[0].tableMenuList[0].menu_category_id)
            const presentMenuId = restaurantData[0].tableMenuList[0].menu_category_id

            //console.log(restaurantData[0].tableMenuList[0].category_dishes)

            const presentCategoryDishesss =
                restaurantData[0].tableMenuList[0].category_dishes
            //console.log(presentCategoryDishesss)

            const presentDishes = presentCategoryDishesss.map(dish => ({
                addoCat: dish.addonCat,
                dishType: dish.dish_Type,
                dishCalories: dish.dish_calories,
                dishCurrency: dish.dish_currency,
                dishDescription: dish.dish_description,
                dishId: dish.dish_id,
                dishImage: dish.dish_image,
                dishName: dish.dish_name,
                dishPrice: dish.dish_price,
                nexturl: dish.nexturl,
                dishAvailability: dish.dish_Availability,
            }))

            //console.log(presentDishes)

            setActiveMenuCategoryId(presentMenuId)
            setActiveCategoryDishes(presentDishes)
            setIsLoader(false)
        } catch (e) {
            console.log(e)
        }
    }
    useEffect(() => {
        getRestaurantDetails()



    }, [])

    const onChangeCategoryDishes = presentActiveCategoryId => {
        const dishesList = restaurantDetails.tableMenuList.find(
            item => item.menu_category_id === presentActiveCategoryId,
        )
        //console.log(dishesList.category_dishes)
        const presentDishes = dishesList.category_dishes.map(dish => ({
            addoCat: dish.addonCat,
            dishType: dish.dish_Type,
            dishCalories: dish.dish_calories,
            dishCurrency: dish.dish_currency,
            dishDescription: dish.dish_description,
            dishId: dish.dish_id,
            dishImage: dish.dish_image,
            dishName: dish.dish_name,
            dishPrice: dish.dish_price,
            nexturl: dish.nexturl,
            dishAvailability: dish.dish_Availability,
        }))

        console.log(presentDishes)
        setActiveCategoryDishes(presentDishes)
    }

    const onRenderCategoryItem = item => {
        //console.log(item)
        const updatedItem = {
            menuCategory: item.menu_category,
            catgoryDishes: item.category_dishes,
            menuCategoryId: item.menu_category_id,
            menuCatgoryImage: item.menu_category_image,
            nexturl: item.nexturl,
        }
        const { menuCategoryId, menuCategory } = updatedItem
        //console.log(updatedItem)
        //console.log(activeMenuCategoryId === menuCategoryId)
        const presentClassName =
            activeMenuCategoryId === menuCategoryId
                ? ' li-menu-category-active'
                : ' li-menu-category-name'

        const onChangeCategory = () => {
            setActiveMenuCategoryId(menuCategoryId)
            onChangeCategoryDishes(menuCategoryId)
        }
        return (
            <li key={menuCategoryId} className="li-menu-item">
                <button
                    type="button"
                    className={presentClassName}
                    onClick={onChangeCategory}
                >
                    {' '}
                    {menuCategory}
                </button>
            </li>
        )
    }

    const onRenderDishItem = item => {
        //console.log(item)
        const {
            dishAvailability,
            dishCalories,
            dishCurrency,
            dishDescription,
            dishId,
            dishPrice,
            dishImage,
            dishName,
            addoCat

        } = item
        //console.log(addoCat.length)
        //console.log(dishId, dishName)


        let newQuantity = 0
        for (let val of cartList) {
            if (val.dishId === dishId) {
                newQuantity = val.quantity
            }
        }



        const onIncrement = () => {
            console.log("onIncrement")
            //console.log(item)

            //
            if (cartList.length === 0) {
                const newCartItem = {
                    dishAvailability,
                    dishCalories,
                    dishCurrency,
                    dishDescription,
                    dishId,
                    dishPrice,
                    dishImage,
                    dishName,
                    addoCat,
                    quantity: 1

                }
                console.log(newCartItem)
                const updatedCartList = [...cartList, newCartItem]
                //console.log(updatedCartList)
                localStorage.setItem("cartList", JSON.stringify(updatedCartList))

            } else {
                //console.log("Cart List", cartList, item)
                const isItem = cartList.find((val) => val.dishId === item.dishId)
                console.log(isItem)


                if (isItem === undefined) {
                    const newCartItem = {
                        dishAvailability,
                        dishCalories,
                        dishCurrency,
                        dishDescription,
                        dishId,
                        dishPrice,
                        dishImage,
                        dishName,
                        addoCat,
                        quantity: 1

                    }
                    //console.log(newCartItem)
                    const updatedCartList = [...cartList, newCartItem]
                    //console.log(updatedCartList)
                    localStorage.setItem("cartList", JSON.stringify(updatedCartList))
                    setCartList(updatedCartList)


                } else {

                    let newUpdatedCartList = []
                    for (let val of cartList) {
                        if (val.dishId === item.dishId) {
                            console.log("need to update quantity")
                            const newCartItem = {
                                dishAvailability: val.dishAvailability,
                                dishCalories: val.dishCalories,
                                dishCurrency: val.dishCurrency,
                                dishDescription: val.dishDescription,
                                dishId: val.dishId,
                                dishPrice: val.dishPrice,
                                dishImage: val.dishImage,
                                dishName: val.dishName,
                                addoCat: val.addocat,
                                quantity: val.quantity + 1

                            }
                            console.log(newCartItem)
                            newUpdatedCartList = [...newUpdatedCartList, newCartItem]

                        } else {
                            newUpdatedCartList = [...newUpdatedCartList, val]
                        }
                    }

                    localStorage.setItem("cartList", JSON.stringify(newUpdatedCartList))
                    setCartList(newUpdatedCartList)


                }
            }
        }

        const onDecrement = () => {
            //console.log(newQuantity)
            if (newQuantity > 0) {
                console.log("quantity will be decremented")

                let newUpdatedCartList = []
                for (let val of cartList) {
                    if (val.dishId === item.dishId) {
                        console.log("need to update quantity")

                        const newCartItem = {
                            dishAvailability: val.dishAvailability,
                            dishCalories: val.dishCalories,
                            dishCurrency: val.dishCurrency,
                            dishDescription: val.dishDescription,
                            dishId: val.dishId,
                            dishPrice: val.dishPrice,
                            dishImage: val.dishImage,
                            dishName: val.dishName,
                            addoCat: val.addocat,
                            quantity: val.quantity - 1

                        }
                        console.log(newCartItem.quantity)
                        if (newCartItem.quantity > 0) {
                            newUpdatedCartList = [...newUpdatedCartList, newCartItem]
                        }


                    } else {
                        newUpdatedCartList = [...newUpdatedCartList, val]
                    }
                }

                localStorage.setItem("cartList", JSON.stringify(newUpdatedCartList))
                setCartList(newUpdatedCartList)

            }
        }


        return (
            <li key={dishId} className="li-dish-item">
                <div className="dish-part-1">
                    {dishAvailability ? (
                        <div className="dish-availabiity-container">
                            <button className="green-box">
                                <p className="green-dot"></p>
                            </button>
                        </div>
                    ) : (
                        <div className="dish-availabiity-container">
                            <button className="red-box">
                                <p className="red-dot"></p>
                            </button>
                        </div>
                    )}
                    <div className="part-1-details-container">
                        <h1 className="dish-name-heading">{dishName}</h1>

                        <p className="dish-price-heading">
                            {dishCurrency} {dishPrice}
                        </p>
                        <p className="dish-discription">{dishDescription}</p>

                        {dishAvailability ? (
                            <div className="quantity-container">
                                <button type="button" className="button-increment" onClick={onDecrement}>
                                    -
                                </button>
                                <p className="counter">{newQuantity}</p>
                                <button type="button" className="button-increment" onClick={onIncrement}>
                                    +
                                </button>
                            </div>
                        ) : (
                            <div>
                                <p className="error-message">Not available</p>
                            </div>
                        )}

                        {
                            addoCat.length > 0 && <p className="cust-avl">Customizations available</p>
                        }
                    </div>
                </div>
                <div className="dish-part-2">
                    <p className="dish-calories">{dishCalories} calories</p>
                </div>
                <div>
                    <img src={dishImage} alt={dishName} className="dish-image" />
                </div>
            </li>
        )
    }

    return (
        <div className="home-container">
            {isLoader ? (
                <div className="loader-container">
                    <TailSpin width={50} height={50} color="#0609ba" />
                </div>
            ) : (
                <>
                    <ul className="home-menu-list">
                        {restaurantDetails.tableMenuList.map(item =>
                            onRenderCategoryItem(item),
                        )}
                    </ul>
                    <ul className="dish-list">
                        {activeCategoryDishes.map(item => onRenderDishItem(item))}
                    </ul>
                </>
            )}
        </div>
    )
}

export default Home
