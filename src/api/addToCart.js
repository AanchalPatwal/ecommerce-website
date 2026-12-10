import { showToast } from "../../showToast";
import { getCartProductFromLS } from "./getCartProductFromLS";
import { updateCartValue } from "./updateCartValue";

export const addToCart = (event, id, stock) => {

    let cartProducts = getCartProductFromLS();

    const curProductElem = document.querySelector(`#card${id}`);

    let quantity = Number(curProductElem.querySelector(".productQuantity").innerText);

    let price = curProductElem.querySelector(".productPrice").innerText;

    price = Number(price.replace("₹", ""));

    let existingProd = cartProducts.find((curProd) => curProd.id === id);

    if (existingProd) {

        quantity = Number(existingProd.quantity) + quantity;

        if (quantity > stock) {
            alert("Sorry! Currently stock not available");
            return;
        }

        cartProducts = cartProducts.map((curProd) => {
            return curProd.id === id
                ? {
                    id,
                    quantity,
                    price: Number((price * quantity).toFixed(2))
                }
                : curProd;
        });

    } else {

        if (quantity > stock) {
            alert("Sorry! Currently stock not available");
            return;
        }

        cartProducts.push({
            id,
            quantity,
            price: Number((price * quantity).toFixed(2))
        });
    }

    localStorage.setItem(
        "cartProductLS",
        JSON.stringify(cartProducts)
    );

    updateCartValue(cartProducts);

    showToast("add", id);
};