import api, { API_BASE_URL, resolveApiAssetUrl } from "./client";

function normalizeProduct(product) {
  if (!product || typeof product !== "object") return product;
  return {
    ...product,
    image: resolveApiAssetUrl(product.image),
  };
}

function normalizeProductList(list) {
  return Array.isArray(list) ? list.map(normalizeProduct) : [];
}

export const productService = {
  getAll: () =>
    api.get("/products").then((res) => normalizeProductList(res.data)),

  getById: (id) =>
    api.get(`/products/${id}`).then((res) => normalizeProduct(res.data)),

  getByCategory: (category) =>
    api
      .get("/products", { params: { category } })
      .then((res) => normalizeProductList(res.data)),

  create: (product) =>
    api.post("/products", product).then((res) => normalizeProduct(res.data)),

  delete: (id) => api.delete(`/products/${id}`),

  buildImageUrl: (category, imageName) =>
    `${API_BASE_URL}/${category}/${imageName}.png`,
};
