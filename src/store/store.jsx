import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import dataReducer from "./dataSlice";

export default configureStore({
  reducer: {
    auth: authReducer,
    data: dataReducer,
  },
});

/* const store =configureStore({
     is ma multiple reducers banye gyy 
       reducer:{
  ye obj hy ye multiple reducer le ga ab humey reducer create karn HY  yr asy hi create nh hoty yr slice 
  sy hoty hy rk folder banye gy slices ky name sy
    } (
  jo data store syy ui per value magwaye gy use selector)
})
  
ye createasyncthunk ye method meri help kary ga api lany ma */ 