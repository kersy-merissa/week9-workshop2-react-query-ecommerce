import { useState } from 'react';
import { useProducts } from '../hooks/useProducts';
import { useProductMutations } from '../hooks/useProductMutations';

export default function ProductList() {
  const [page, setPage] = useState(1);
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');

  // Reading data (from useProducts.js)
  const { products, total, hasMore, isLoading, isFetching, isPlaceholderData, error } =
    useProducts(page);

  // Changing data (from useProductMutations.js)
  const { addProduct, isAdding, addError, deleteProduct, deleteError } =
    useProductMutations();

  function handleSubmit(event) {
    event.preventDefault();
    addProduct(
      { title, price: Number(price) },
      {
        onSuccess: () => {
          setTitle('');
          setPrice('');
        },
      }
    );
  }

  if (isLoading) return <p>Loading products...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Product name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />
        <button type="submit" disabled={isAdding}>
          {isAdding ? 'Adding...' : 'Add product'}
        </button>
      </form>

      {addError && <p>Could not add: {addError.message}</p>}
      {deleteError && <p>Could not delete: {deleteError.message}</p>}

      <p>
        Page {page} · {total} products {isFetching && '(updating...)'}
      </p>

      <ul>
        {products.map((product) => (
          <li key={product.id}>
            {product.thumbnail && (
              <img src={product.thumbnail} alt={product.title} width="60" />
            )}
            <strong>{product.title}</strong> — ${product.price}
            <button onClick={() => deleteProduct(product.id)}>Delete</button>
          </li>
        ))}
      </ul>

      <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}>
        Previous
      </button>
      <button
        onClick={() => setPage((p) => p + 1)}
        disabled={isPlaceholderData || !hasMore}
      >
        Next
      </button>
    </div>
  );
}