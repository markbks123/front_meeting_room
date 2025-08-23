import { Action, configureStore , ThunkAction,} from "@reduxjs/toolkit"
import { useDispatch } from "react-redux";
import languageSlice from "./slices/language/languageSlice";



const store = configureStore({
    reducer:{
        language:languageSlice,
    }
})



export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
export type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>;
export const useAppDispatch = () => useDispatch<AppDispatch>();

export default store;
