import React,{ useEffect, useState } from 'react';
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
        const exists = products.find((p) => p.itemId === product.itemId);
        if (exists) {
            setProducts(
                products.map((p) =>
                    p.itemId === product.itemId ? { ...p, amount: p.amount + 1 } : p
                )
            );
        } else {
            setProducts([...products, { ...product, amount: 1 }]);
        }
    };

    //Eliminar un producto del carrito
    const removeProductFromCart = (productId: number) => {
        setProducts((prevProducts) => prevProducts.filter((product: Product) => product.itemId !== productId));
    };

    const removeAllProductsFromCart = () => {
        setProducts([]);
        setCartNumber(0);
    };

    const itemsInCart = (_n: number): number => {
        const totalItems = products.reduce((sum, product) => sum + product.amount, 0);
        return totalItems;
    };

    //Actualizar la cantidad de un producto en el carrito
    const updateAmount = (productId: number, n: number) => {
        setProducts((prevProducts) =>
            prevProducts
                .map((p) =>
                    p.itemId === productId ? { ...p, amount: p.amount + n } : p
                )
                .filter((p) => p.amount > 0)
        );
    };
    //Calcular el total del carrito
    const cartTotal = (products: Product[]): number => {
        let total: number = 0;
        for (let i: number =0; i < products.length; i++) {
            total += products[i].price * products[i].amount;
        }
        return total;
    }

    useEffect(() => {
        const totalItems = products.reduce((sum, product) => sum + product.amount, 0);
        setCartNumber(totalItems);
    }, [products]);

    const itemSearch = (e: string) => {
        setSearch(e);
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