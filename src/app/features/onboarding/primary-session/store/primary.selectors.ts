import { createFeatureSelector, createSelector } from '@ngrx/store';
import { PrimarySessionState } from './primary.reducer';

export const selectPrimaryState = createFeatureSelector<PrimarySessionState>('primarySession');

export const selectApplicationId = createSelector(
  selectPrimaryState,
  (state) => state.applicationId
);

export const selectPrimaryInitialized = createSelector(
  selectPrimaryState,
  (state) => state.initialized
);