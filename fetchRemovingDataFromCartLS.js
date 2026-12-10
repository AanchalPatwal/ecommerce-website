import { showToast } from "./showToast";
import { getCartProductFromLS } from "./src/api/getCartProductFromLS";
import { updateCartValue } from "./src/api/updateCartValue";
import { updateCartProductTotal } from "./updateCartProductTotal";

export const fetchRemovingDataFromCartLS = (id) => {
    let cartProducts = getCartProductFromLS();
    
    let removedData = cartProducts.filter((curProd) => curProd.id !== id);
    

    // Update localStorage
    localStorage.setItem('cartProductLS', JSON.stringify(removedData));


    // -------------To Remove the div Onclick------------------

    let removeDiv = document.getElementById(`card${id}`);
    if (removeDiv){
        removeDiv.remove();

        // ---show alert when the product is removing---------------
        showToast("delete", id)
    };


    // Update cart count and total
    updateCartValue(removedData);
    updateCartProductTotal();

    
    return removedData;
};


