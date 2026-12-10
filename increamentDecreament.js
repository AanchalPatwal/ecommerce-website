import { getCartProductFromLS } from "./src/api/getCartProductFromLS";
import { updateCartProductTotal } from "./updateCartProductTotal";

export const increamentDecreament = (event, id, stock, price) => {
    const currentCardElement = document.querySelector(`#card${id}`);

    const productQuantity = currentCardElement.querySelector(".productQuantity");

    const productPrice = currentCardElement.querySelector(".productPrice");


    let quantity = 1;
    let localStoragePrice = 0;


    // ----------------get the data from local storage------------------------
    let cartProducts = getCartProductFromLS();
    let existingProduct = cartProducts.find((curProd) => curProd.id === id);

    if ( existingProduct){
        quantity = existingProduct.quantity;
        localStoragePrice = existingProduct.price;
    }else{
        localStoragePrice = price;
        price = price;
    }

    if (event.target.className === "cartIncreament"){
        if (quantity < stock){
            quantity += 1;
        }else{
            alert("sorry! Currently Stock not available");
            quantity = stock;
            localStoragePrice = price * stock;
        }
    }
    if (event.target.className === "cartDecreament"){
        if (quantity > 1){
            quantity -= 1;
        }
    }

    // ------------finally update the price in localStorage------------------------------
    localStoragePrice = price * quantity;
    localStoragePrice = Number(localStoragePrice.toFixed(2));   //toFixed always returns the string.

    let updatedCart = cartProducts.map((curProd) => {
            return curProd.id === id ?  { id, quantity, price : localStoragePrice} :  curProd;
    });
        console.log(updatedCart);
        
    localStorage.setItem('cartProductLS', JSON.stringify(updatedCart));

    productQuantity.textContent = quantity;
    productPrice.textContent = localStoragePrice;


    //-------------------Calculating the card total in our cartproducts page-----------------
    
    updateCartProductTotal();
}   