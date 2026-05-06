const BASE_URL = 'https://fakestoreapi.com';

// ✅ GET all products
export async function fetchProducts() {
  try {
    const res = await fetch(`${BASE_URL}/products`);

    if (!res.ok) {
      throw new Error(`HTTP error: ${res.status}`);
    }

    return await res.json();
  } catch (error) {
    console.error("Fetch Products Error:", error);
    throw error;
  }
}

// ✅ ADD new product
export async function addProduct(product) {
  try {
    const res = await fetch(`${BASE_URL}/products`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(product),
    });

    if (!res.ok) {
      throw new Error('Failed to add product');
    }

    return await res.json();
  } catch (error) {
    console.error("Add Product Error:", error);
    throw error;
  }
}

// ✅ DELETE product
export async function deleteProduct(id) {
  try {
    const res = await fetch(`${BASE_URL}/products/${id}`, {
      method: 'DELETE'
    });

    if (!res.ok) {
      throw new Error('Failed to delete product');
    }

    return await res.json();
  } catch (error) {
    console.error("Delete Product Error:", error);
    throw error;
  }
}