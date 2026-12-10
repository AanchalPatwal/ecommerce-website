const cartValue = document.querySelector("#cartValue");

export const updateCartValue = (cartProducts) => {

    const totalQuantity = cartProducts.reduce((total, curProd) => total + Number(curProd.quantity || 0), 0);

    return (cartValue.innerHTML = `<i class="fa-solid fa-cart-shopping">${totalQuantity}</i>`);
};