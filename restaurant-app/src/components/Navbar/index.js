import './index.css'
import { AiOutlineShoppingCart } from 'react-icons/ai'

const Navbar = () => {
    //console.log(restaurantName)
    return (
        <div className="navbar-container">
            <div>
                <h1 className="navbar-heading">UNI Resto Cafe</h1>
            </div>
            <div className="navbar-part-2">
                <div className="navbar-my-orders">My Orders</div>

                <div>
                    {' '}
                    <AiOutlineShoppingCart className="navbar-cart-icon" />
                </div>
            </div>
        </div>
    )
}

export default Navbar
