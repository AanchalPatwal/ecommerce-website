import { getCartProductFromLS } from "./src/api/getCartProductFromLS";

export const updateCartProductTotal = () => {

    let productSubTotal = document.querySelector(".productSubTotal");
    let productFinalTotal = document.querySelector(".productFinalTotal");


    let cartProducts = getCartProductFromLS();
    let initialValue = 0;
    let totalProductPrice = cartProducts.reduce((accumulator, curProd) => {
        let productPrice = Number(curProd.price) || 0;
        return accumulator + productPrice;
    },initialValue);


    productSubTotal.textContent = `₹${totalProductPrice.toFixed(2)}`;
    productFinalTotal.textContent = `₹${(totalProductPrice + 50).toFixed(2)}`;  //50 is the shipping charges.
}