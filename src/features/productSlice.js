//новое
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const API_URL = "http://localhost:5000/api/product"; 

export const registerProduct = createAsyncThunk(
  "auth/registration",
  async (
    { brand, model, title, description, price},
    { rejectWithValue },
  ) => {
    try {
      const response = await fetch(`${API_URL}/registration`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ brand, model, title, description, price}),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message) || "Ошибка при регистрации";
      }

      localStorage.setItem("token", data.token); // сохраняем токен в локалсторадж

      return data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  },
);


const producrtSlice = createSlice({
  name: "product",
  initialState: {
    products: null,
    token: localStorage.getItem("token") || null,
    error: null,
    loading: false,
  },

 extraReducers: (builder) => {
     builder
       .addCase(registerProduct.pending, (state) => {
         //  состояние при регистрации (если в режиме ожидания)
    state.loading = true; //  то  мы изменяем состояние то что у нас идет загрузка
            state.error = null; //  и тут мы сбрасываем предудщ  ошибку если она была и если нет
          })
          .addCase(registerProduct.fulfilled, (state, action) => {
            state.loading = false; // ост загрузку так как режим ожидания закончился
            state.token = action.payload.token; // присваиваем токен из полученыных данных
            state.products = action.payload.producrts; // присваиваем данные пользователя  из полученных данных
          })
          .addCase(registerProduct.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload.error;
          })
            .addCase(fetchProduct.pending, (state) => {
            //  состояние при регистрации (если в режиме ожидания)
            state.loading = true; //  то  мы изменяем состояние то что у нас идет загрузка
            state.error = null; //  и тут мы сбрасываем предудщ  ошибку если она была и если нет
          })
          .addCase(fetchProduct.fulfilled, (state, action) => {
            state.loading = false; // ост загрузку так как режим ожидания закончился
            state.token = action.payload.token; // присваиваем токен из полученыных данных
            state.products = action.payload; // присваиваем данные пользователя  из полученных данных
          })
            .addCase(fetchProduct.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload.error;
       })
   },
 });
 
 export default producrtSlice.reducer;
  

