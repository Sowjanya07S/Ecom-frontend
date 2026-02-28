import { createAsyncThunk } from "@reduxjs/toolkit";
import productService from "../services/productService";
import { PRODUCTS as DEFAULT_PRODUCTS } from "../../data/products";

export const fetchProducts = createAsyncThunk("products/fetch", async () => {
  return productService.getAll(DEFAULT_PRODUCTS);
});

export const addProduct = createAsyncThunk("products/add", async (product) => {
  return productService.add(product, DEFAULT_PRODUCTS);
});

export const updateProduct = createAsyncThunk("products/update", async (product) => {
  return productService.update(product, DEFAULT_PRODUCTS);
});

export const deleteProduct = createAsyncThunk("products/delete", async (id) => {
  return productService.remove(id, DEFAULT_PRODUCTS);
});

export const resetProducts = createAsyncThunk("products/reset", async () => {
  return productService.reset(DEFAULT_PRODUCTS);
});