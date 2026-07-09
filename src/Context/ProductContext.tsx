import React,{ useState } from 'react';
import {Product, ProductContextState} from '../Types/Product';

interface ProvideProps{
    children: React.ReactNode;
}

export const Context = React.createContext<ProductContextState | null>(null);

const ProductProvider : React.FC<ProvideProps> = ({children}) => {

    //Estado para almacenar la lista de productos
    const [products, setProducts] = useState<Product[]>([]);

    //Estado para almacenar el número de elementos en el carrito
    const [cartNumber, setCartNumber] = useState<number>(0);

    //Estado para almacenar el termión de búsqueda
    const [search, setSearch] = useState<string>('');

    //Agregar un producto al carrito
    const addProductToCart = (product: Product) => {
        const addedProduct: Product = {
            itemId: product.itemId,
            imageUrl: product.imageUrl,
            name: product.name,
            description: product.description,
            price: product.price,
            amount: product.amount,
        };
        let addProduct: boolean = true;
        for (let i: number = 0; i < products.length; i++) {
            if (products[i].itemId === addedProduct.itemId) {
                products[i].amount++;
                addProduct = false;
            }
        }
        if (addProduct) {
            setProducts([...products, addedProduct]);
        }
    };

    //Eliminar un producto del carrito
    const removeProductFromCart = (productId: number) => {
        setProducts(products.filter((product: Product) => product.itemId !== productId));
    };

    //Elminar todos los productos del carrito
    const removeAllProductsFromCart = () => {
        setProducts([]);
        setCartNumber(0);
    };

    const itemsInCart = (n: number) => {
        setCartNumber(cartNumber + n);
        return cartNumber;
    };

    //Actualizar la cantidad de un producto en el carrito
    const updateAmount = (productId: number, n: number) => {
        for (let i: number = 0; i < products.length; i++) {
            if (productId === products[i].itemId) {
                products[i].amount = n;
            }
        }
    }
    //Calcular el total del carrito
    const cartTotal = (products: Product[]): number => {
        let total: number = 0;
        for (let i: number =0; i < products.length; i++) {
            total += products[i].price * products[i].amount;
        }
        return total;
    }

    //Realizar una busqueda de productos
    const itemSearch = (e: string) => {
        if (e){
            setSearch(e);
        }
    }

    return (
        <Context.Provider value={{
            products,
            addProductToCart,
            removeProductFromCart,
            itemsInCart,
            cartTotal,
            cartNumber,
            updateAmount,
            itemSearch,
            search,
            removeAllProductsFromCart
        }}>
            {children}
        </Context.Provider>
    );
}

export default ProductProvider;