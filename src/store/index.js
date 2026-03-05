//这个文件负责创建全局唯一的 Redux Store 实例，并将各个切片组合在一起。
import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import drawingReducer from './drawingSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    drawing: drawingReducer,//接收 drawingSlice 中的状态更新
  },
});

export default store;
