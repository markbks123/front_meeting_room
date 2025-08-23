import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { initialState } from "./language.utils";

const languageSlice = createSlice({
    name: "language",
    initialState,
    reducers: {
        setLanguage: (state, action: PayloadAction<string>) => {
            state.locale = action.payload;
          },
    }
});

export const { setLanguage } = languageSlice.actions;
export default languageSlice.reducer;
