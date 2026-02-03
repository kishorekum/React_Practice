import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./redux/counterReducer";
import newCounterReducer from "./redux/newCounterReducer";

const store = configureStore({
  reducer: {
    counter: counterReducer,
    newCounter: newCounterReducer,
  },
});

export default store;
