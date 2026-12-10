export function showToast(operation, id){
    const toast = document.createElement("div");
    toast.classList.add("toast");


    if (operation === "add"){
        toast.textContent = `Product of id ${id} has been added`;
    }
    else {
        toast.textContent = `Product of id ${id} has been deleted`;
    }


    document.body.append(toast);


    //Automatically remove the toast after few seconds-------------------
    setTimeout(() => {
        toast.remove();
    }, 2000);
}