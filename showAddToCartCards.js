import { fetchQuantityFromCartLS } from "./fetchQuantityFromCartLS";
import { fetchRemovingDataFromCartLS } from "./fetchRemovingDataFromCartLS";
import { increamentDecreament } from "./increamentDecreament";
import { getCartProductFromLS } from "./src/api/getCartProductFromLS";
import products from "./src/api/products.json";
import { updateCartValue } from "./src/api/updateCartValue";
import { updateCartProductTotal } from "./updateCartProductTotal";

let cartProducts = getCartProductFromLS();



let filteredProduct = products.filter((curProd) => {
    return(cartProducts.find((curElem) => curElem.id === curProd.id));
})
console.log(filteredProduct);





const cartElement = document.querySelector("#productCartContainer");
const templateContainer = document.querySelector("#productCartTmplate");

const showCartProduct = () => {
    filteredProduct.forEach((curProd) => {
        const {id, category, price, stock, name, image} = curProd;

        let productClone = document.importNode(templateContainer.content,true);


        const lsActualData = fetchQuantityFromCartLS(id,price);

        productClone.querySelector(".productQuantity").textContent = lsActualData.quantity;
        productClone.querySelector(".category").textContent = category;
        productClone.querySelector("#cardValue").setAttribute("id", `card${id}`);
        productClone.querySelector(".productImage").src = image;
        productClone.querySelector(".productImage").alt = name;
        productClone.querySelector(".productName").textContent = name;
        productClone.querySelector(".productName").textContent = name;
        productClone.querySelector(".productPrice").textContent = lsActualData.price.toFixed(2);

        productClone.querySelector(".remove-to-cart-button").addEventListener("click", (event) => {
            fetchRemovingDataFromCartLS(id);
        });

        productClone.querySelector(".stockElement").addEventListener("click", (event) => {
            increamentDecreament(event, id, stock, price);
        });

        cartElement.append(productClone);
    });
}
    


//------------Showing the cartproducts-------------------------------

showCartProduct();
updateCartValue(cartProducts);

//-------------------Calculating the card total in our cartproducts page-----------------

updateCartProductTotal();   