import { createSlice } from '@reduxjs/toolkit'

export const alertSlice = createSlice({
    name: "alerts",
    // multiple reducers and initialStates can be created in the redux object...
    initialState: {
        loading: false
    },
    reducers: {
        showLoading: (state) => {
            state.loading = true
        },
        hideLoading: (state) => {
            state.loading = false
        }
    }
})

export const { showLoading, hideLoading } = alertSlice.actions