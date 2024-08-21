import { configureStore } from '@reduxjs/toolkit';
import dataSlice from './slices/dataSlice';
import { censusApi } from './services/census';

export const store = configureStore({
  reducer: {
    data: dataSlice,
    [censusApi.reducerPath]: censusApi.reducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(censusApi.middleware),
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;
