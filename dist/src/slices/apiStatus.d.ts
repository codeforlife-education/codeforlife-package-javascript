import { Slice, CaseReducer, ActionCreatorWithPayload, ActionCreatorWithoutPayload } from '@reduxjs/toolkit';
import { Selector } from 'reselect';
export type ApiError = "sessionExpired" | "forbidden" | "server";
export interface ApiStatusState {
    lastRequestAt?: number;
    /** An API error the user hasn't dismissed yet. */
    error?: ApiError;
}
/**
 * The status of the app's API requests, kept up to date by
 * `apiStatusMiddleware`. Add both to the app's store to use the dialogs in
 * `codeforlife/features`.
 */
export declare const apiStatusSlice: Slice<ApiStatusState, {
    recordServerRequest: CaseReducer<ApiStatusState, {
        payload: number;
        type: string;
    }> & {
        _reducerDefinitionType: import("@reduxjs/toolkit").ReducerType.reducer;
    };
    setApiError: CaseReducer<ApiStatusState, {
        payload: ApiError;
        type: string;
    }> & {
        _reducerDefinitionType: import("@reduxjs/toolkit").ReducerType.reducer;
    };
    clearApiError: CaseReducer<ApiStatusState, {
        payload: void;
        type: string;
    }> & {
        _reducerDefinitionType: import("@reduxjs/toolkit").ReducerType.reducer;
    };
}, "apiStatus", "apiStatus", {
    selectLastServerRequestAt: (state: ApiStatusState) => number | undefined;
    selectApiError: (state: ApiStatusState) => ApiError | undefined;
}>;
export declare const recordServerRequest: ActionCreatorWithPayload<number, "apiStatus/recordServerRequest">, setApiError: ActionCreatorWithPayload<ApiError, "apiStatus/setApiError">, clearApiError: ActionCreatorWithoutPayload<"apiStatus/clearApiError">;
export declare const selectLastServerRequestAt: Selector<{
    apiStatus: ApiStatusState;
}, number | undefined, []> & {
    unwrapped: (state: ApiStatusState) => number | undefined;
}, selectApiError: Selector<{
    apiStatus: ApiStatusState;
}, ApiError | undefined, []> & {
    unwrapped: (state: ApiStatusState) => ApiError | undefined;
};
