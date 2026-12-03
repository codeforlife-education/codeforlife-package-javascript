import type { PayloadAction } from "@reduxjs/toolkit"

import createSlice from "./createSlice"

export type ApiError = "sessionExpired" | "forbidden" | "server"

export interface ApiStatusState {
  lastRequestAt?: number
  /** An API error the user hasn't dismissed yet. */
  error?: ApiError
}

const initialState: ApiStatusState = {}

/**
 * The status of the app's API requests, kept up to date by
 * `apiStatusMiddleware`. Add both to the app's store to use the dialogs in
 * `codeforlife/features`.
 */
export const apiStatusSlice = createSlice({
  name: "apiStatus",
  initialState,
  reducers: create => ({
    recordServerRequest: create.reducer(
      (state, action: PayloadAction<number>) => {
        state.lastRequestAt = action.payload
      },
    ),
    setApiError: create.reducer((state, action: PayloadAction<ApiError>) => {
      state.error = action.payload
    }),
    clearApiError: create.reducer(state => {
      state.error = undefined
    }),
  }),
  selectors: {
    selectLastServerRequestAt: state => state.lastRequestAt,
    selectApiError: state => state.error,
  },
})

export const { recordServerRequest, setApiError, clearApiError } =
  apiStatusSlice.actions
export const { selectLastServerRequestAt, selectApiError } =
  apiStatusSlice.selectors
