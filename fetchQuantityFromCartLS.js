import { getCartProductFromLS } from "./getCartProducts";

export const fetchQuantityFromCartLS = (id, price) => {
    let cartProducts = getCartProductFromLS();

    let exixtingProduct = cartProducts.find((cusProd) => cusProd.id == id);
    let quantity = 1;

    if(exixtingProduct)
    {
        quantity = exixtingProduct.quantity;
        price = exixtingProduct.price;
    }

    return {quantity, price};
};