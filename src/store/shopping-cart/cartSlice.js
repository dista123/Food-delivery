import { createSlice } from "@reduxjs/toolkit";

// ambil data dari localStorage (biar kalau reload ga hilang belanjaannya)
const items =
  localStorage.getItem("cartItems") !== null
    ? JSON.parse(localStorage.getItem("cartItems"))
    : [];

const totalHarga =
  localStorage.getItem("totalAmount") !== null
    ? JSON.parse(localStorage.getItem("totalAmount"))
    : 0;

const totalJumlah =
  localStorage.getItem("totalQuantity") !== null
    ? JSON.parse(localStorage.getItem("totalQuantity"))
    : 0;

// fungsi buat nyimpen data terbaru ke localStorage
const simpanData = (item, totalHarga, totalJumlah) => {
  localStorage.setItem("cartItems", JSON.stringify(item));
  localStorage.setItem("totalAmount", JSON.stringify(totalHarga));
  localStorage.setItem("totalQuantity", JSON.stringify(totalJumlah));
};

// state awal
const initialState = {
  cartItems: items,
  totalQuantity: totalJumlah,
  totalAmount: totalHarga,
};

const cartSlice = createSlice({
  name: "keranjang",
  initialState,

  reducers: {
    // 🛒 tambah item baru
    addItem(state, action) {
      const produkBaru = action.payload;
      const id = produkBaru.id;
      const extraTopping = produkBaru.extraIngredients;

      const produkAda = state.cartItems.find(
        (item) => item.id === id
      );

      // kalau belum ada atau topping beda → masukin produk baru
      if (
        !produkAda ||
        (produkAda &&
          JSON.stringify(produkAda.extraIngredients) !==
            JSON.stringify(extraTopping))
      ) {
        state.cartItems.push({
          id: produkBaru.id,
          title: produkBaru.title,
          image01: produkBaru.image01,
          price: produkBaru.price,
          quantity: 1,
          totalPrice: produkBaru.price,
          extraIngredients: produkBaru.extraIngredients,
        });
        state.totalQuantity++;
      } else {
        // kalau udah ada → nambahin jumlah
        state.totalQuantity++;
        produkAda.quantity++;
        produkAda.totalPrice =
          Number(produkAda.totalPrice) + Number(produkBaru.price);
      }

      // hitung ulang total harga
      state.totalAmount = state.cartItems.reduce(
        (total, item) => total + Number(item.price) * Number(item.quantity),
        0
      );

      simpanData(state.cartItems, state.totalAmount, state.totalQuantity);
    },

    // ❌ kurangi item 1 biji
    removeItem(state, action) {
      const id = action.payload;
      const produkAda = state.cartItems.find((item) => item.id === id);
      state.totalQuantity--;

      if (produkAda.quantity === 1) {
        // kalau sisa 1 → hapus total dari keranjang
        state.cartItems = state.cartItems.filter((item) => item.id !== id);
      } else {
        produkAda.quantity--;
        produkAda.totalPrice =
          Number(produkAda.totalPrice) - Number(produkAda.price);
      }

      // hitung ulang total harga
      state.totalAmount = state.cartItems.reduce(
        (total, item) => total + Number(item.price) * Number(item.quantity),
        0
      );

      simpanData(state.cartItems, state.totalAmount, state.totalQuantity);
    },

    // 🗑️ hapus produk langsung
    deleteItem(state, action) {
      const id = action.payload;
      const produkAda = state.cartItems.find((item) => item.id === id);

      if (produkAda) {
        state.cartItems = state.cartItems.filter((item) => item.id !== id);
        state.totalQuantity -= produkAda.quantity;
      }

      state.totalAmount = state.cartItems.reduce(
        (total, item) => total + Number(item.price) * Number(item.quantity),
        0
      );

      simpanData(state.cartItems, state.totalAmount, state.totalQuantity);
    },

    // 🔥 clear keranjang pas checkout
    clearCart(state) {
      state.cartItems = [];
      state.totalQuantity = 0;
      state.totalAmount = 0;
      simpanData([], 0, 0);
    },
  },
});

export const cartActions = cartSlice.actions;
export default cartSlice;
