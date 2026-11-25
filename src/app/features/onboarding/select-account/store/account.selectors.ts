import { createFeatureSelector, createSelector } from '@ngrx/store';
import { SelectAccountState } from './account.reducer';

export const selectAccountState = createFeatureSelector<SelectAccountState>('selectAccount');

export const selectAvailableAccounts = createSelector(
  selectAccountState,
  (state) => state.availableAccounts
);

export const selectSelectedAccountCount = createSelector(
  selectAvailableAccounts,
  (accounts) => accounts.filter((a) => a.selected).length
);

export const selectIsAccountCompleted = createSelector(
  selectAccountState,
  (state) => state.accountCompleted
);