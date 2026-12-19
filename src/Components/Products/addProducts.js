const productSlice = createSlice({
    name: "product",
    initialState: {
        token: localStorage.getItem('token') || null,
        loading: false,
        error: null
    },
    name: "products",
    initialState: {
        token: localStorage.getItem('token') || null,
        loading: false,
        error: null
    },
    extraReducers: (builder) => {
        builder.addCase(addProduct.pending, (state) => {
            state.loading = true
            state.error = null
        }).addCase(addProduct.fulfilled, (state, action) => {
            state.loading = false
            state.token = action.payload.token
        }).addCase(addProduct.rejected, (state, action) => {
            state.loading = false
            state.error = action.payload || action.error.message
        })
    }
})
export default productSlice