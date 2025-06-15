import api from '../api';

export function createProduct(payload: {
  name: string;
  price: number;
  description?: string;
}) {
  return api.post('/product', payload);
}

export function getProducts() {
  return api.get('/product');
}

export function getProductById(id: string) {
  return api.get(`/product/${id}`);
}