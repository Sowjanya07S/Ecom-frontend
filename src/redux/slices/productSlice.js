import { createSlice } from "@reduxjs/toolkit";
import { fetchProducts, addProduct, updateProduct, deleteProduct, resetProducts } from "../actions/productActions";

const initialState = {
  items: [],
  status: "idle", // idle | loading | succeeded | failed
  error: null,

  // UI filters (optional but useful)
  category: "ALL", // ALL | MEN | WOMEN | KIDS
  query: "",
};

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setCategory(state, action) {
      state.category = action.payload;
    },
    setQuery(state, action) {
      state.query = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // fetch
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error?.message || "Fetch failed";
      })

      // add/update/delete/reset (they return full updated array)
      .addCase(addProduct.fulfilled, (state, action) => {
        state.items = action.payload;
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        state.items = action.payload;
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.items = action.payload;
      })
      .addCase(resetProducts.fulfilled, (state, action) => {
        state.items = action.payload;
      });
  },
});

export const { setCategory, setQuery } = productSlice.actions;
export default productSlice.reducer;