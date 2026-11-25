import { createReducer, on } from '@ngrx/store';
import { AccountOption } from '../../../../core/models/primary-onboarding.model';
import { PrimaryActions } from '../../primary-session/store/primary.actions';
import { AccountActions } from './account.actions';

export interface SelectAccountState {
  availableAccounts: AccountOption[];
  accountCompleted: boolean;
  saving: boolean;
}

export const initialAccountState: SelectAccountState = {
  availableAccounts: [],
  accountCompleted: false,
  saving: false
};

export const accountReducer = createReducer(
  initialAccountState,

  on(PrimaryActions.loadPrimaryJsonSuccess, (state, { payload }) => ({
    ...state,
    availableAccounts: payload.accounts.map((acc) => ({ ...acc }))
  })),

  on(AccountActions.toggleAccount, (state, { code }) => ({
    ...state,
    availableAccounts: state.availableAccounts.map((acc) =>
      acc.code === code ? { ...acc, selected: !acc.selected } : acc
    )
  })),

  on(AccountActions.saveAccountsAndContinue, (state) => ({
    ...state,
    saving: true
  })),

  on(AccountActions.saveAccountsSuccess, (state) => ({
    ...state,
    saving: false,
    accountCompleted: true
  }))
);