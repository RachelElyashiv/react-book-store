// // src/redux/store.ts
// import { configureStore } from '@reduxjs/toolkit';
// import cartReducer from './cartSlice'; 
// import userReducer from './userSlice'; 

// const store = configureStore({
//   reducer: {
//     cart: cartReducer,
//     user: userReducer,
//   },
// });

// export type RootState = ReturnType<typeof store.getState>;
// export type AppDispatch = typeof store.dispatch;

// export default store;

// src/redux/store.ts
import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cartSlice';
import userReducer from './userSlice';
import messageReducer from './messageSlice'; // ⭐️ ייבוא ה-messageReducer החדש

const store = configureStore({
  reducer: {
    cart: cartReducer,
    user: userReducer,
    message: messageReducer, // ⭐️ הוספת messageReducer ל-store
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;