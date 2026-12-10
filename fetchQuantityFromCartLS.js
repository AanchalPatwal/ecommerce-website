import { getCartProductFromLS } from "./src/api/getCartProductFromLS";

export const fetchQuantityFromCartLS = (id,price) => {
    let cartProducts = getCartProductFromLS();
    let quantity = 1;
    
    let existingProduct = cartProducts.find((curProd) => Number(curProd.id) === Number(id));
    
    if (existingProduct){
        quantity = Number(existingProduct.quantity);
        price = Number(existingProduct.price);
    }

    return {quantity,price};

};