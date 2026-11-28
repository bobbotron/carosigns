import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Level, PracticeModeState, Sign } from "../types/Sign";

interface AppState {
  selectedSign?: Sign;
  searchSelectedSign?: Sign;
  selectedLevel?: Level;
  searchText: string;
  practiceMode: PracticeModeState;
}
const initialState: AppState = {
  selectedSign: undefined,
  searchSelectedSign: undefined,
  selectedLevel: undefined,
  searchText: "",
  practiceMode: { active: false },
};

const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    setSearchText: (state, action: PayloadAction<string>) => {
      state.searchText = action.payload;
      state.searchSelectedSign = undefined;
    },
    setSearchSelectedSign: (state, action: PayloadAction<Sign | undefined>) => {
      state.searchSelectedSign = action.payload;
    },
    setSelectedLevel: (state, action: PayloadAction<Level | undefined>) => {
      state.selectedLevel = action.payload;
    },
    setSelectedSign: (state, action: PayloadAction<Sign | undefined>) => {
      state.selectedSign = action.payload;
    },
    setPracticeMode: (state, action: PayloadAction<PracticeModeState>) => {
      if (action.payload.active) {
        state.searchText = "";
        state.selectedLevel = undefined;
        state.selectedSign = undefined;
        state.practiceMode = action.payload;
      } else {
        state.practiceMode = action.payload;
      }
    },
  },
});

const { actions, reducer } = appSlice;
export const {
  setSearchText,
  setSearchSelectedSign,
  setSelectedLevel,
  setSelectedSign,
  setPracticeMode,
} = actions;
export default reducer;
