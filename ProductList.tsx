import { useEffect } from 'react';
import { useProductStore } from '../store/useProductStore';

export default function ProductList() {
    const products = useProductStore(
        (state) => state.products
    );

    const requestState = useProductStore(
        (state) => state.requestState
    );

    const fetchProducts = useProductStore(
        (state) => state.fetchProducts
    );

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    if (
        requestState.status === 'idle' ||
        requestState.status === 'loading'
    ) {
        return <p>Загрузка товаров...</p>;
    }

    if (requestState.status === 'error') {
        return (
            <div>
                <p>Ошибка: {requestState.message}</p>
                <button onClick={fetchProducts}>
                    Повторить запрос
                </button>
            </div>
        );
    }

    return (
        <div>
            <h2>Список товаров</h2>

            {products.length === 0 ? (
                <p>Товары отсутствуют</p>
            ) : (
                products.map((product) => (
                    <div key={product.id}>
                        <h3>{product.title}</h3>
                        <p>Цена: {product.price} ₽</p>
                    </div>
                ))
            )}
        </div>
    );
}
