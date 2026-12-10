export const getCartProductFromLS = () => {
    let cartProducts = localStorage.getItem("cartProductLS");
    if (!cartProducts) {
        return [];
    }
    else{
        return JSON.parse(cartProducts);
    }
}