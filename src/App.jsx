import products from "./api/products.json";
import "./App.css";
import {showProductContainer} from "./api/homeProductCards.js";
import {getCartProductFromLS} from "./api/getCartProductFromLS.js";
import {updateCartValue} from "./api/updateCartValue.js";


function App(){
    console.log(products);
    return (
        <div>
           
        </div>
    );
}

showProductContainer(products);

updateCartValue(getCartProductFromLS());

export default App;

