const BASE_URL = 'https://dummyjson.com/products';

export async function fetchProducts({ page = 1, limit = 6 }) {
  const skip = (page - 1) * limit;
  const response = await fetch(`${BASE_URL}?limit=${limit}&skip=${skip}`);

  if (!response.ok) {
    throw new Error('Failed to fetch products');
  }

  const data = await response.json();

  return {
    items: data.products,
    total: data.total,
    page,
    limit,
    hasMore: skip + data.products.length < data.total,
  };
}

export async function createProduct(newProduct) {
  const response = await fetch(`${BASE_URL}/add`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newProduct),
  });

  if (!response.ok) {
    throw new Error('Failed to add product');
  }

  return response.json();
}

export async function deleteProductById(id) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error('Failed to delete product');
  }

  return response.json();
}
