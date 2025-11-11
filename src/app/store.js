import { configureStore } from '@reduxjs/toolkit';
import studyReducer from './studySlice';

export const store = configureStore({
  reducer: {
    // Tất cả state liên quan đến "study" sẽ được quản lý bởi studyReducer
    study: studyReducer,
  },
});