import { useContext } from 'react'
import MainContext from "../../context/MainContext"
import './index.css'
import { AiOutlineShoppingCart } from 'react-icons/ai'

const Navbar = () => {


    const { getTotalQuantity } = useContext(MainContext)



    const quantity = getTotalQuantity()


    return (
        <div className="navbar-container">
            <div>
                <h1 className="navbar-heading">UNI Resto Cafe</h1>
            </div>
            <div className="navbar-part-2">
                <div className="navbar-my-orders">My Orders</div>

                <div className="cart-icon-container">
                    <p className="cart-count">{quantity}</p>
                    <AiOutlineShoppingCart className="navbar-cart-icon" />
                </div>
            </div>
        </div>
    )
}

export default Navbar
