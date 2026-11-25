import { createReducer, on } from '@ngrx/store';
import { PrimaryOnboardingPayload } from '../../../../core/models/primary-onboarding.model';
import { PrimaryActions } from './primary.actions';

export interface PrimarySessionState {
  applicationId: string;
  applicantName: string;
  initialized: boolean;
  loading: boolean;
  rawPrimaryJson: PrimaryOnboardingPayload | null;
  error: string | null;
}

export const initialPrimaryState: PrimarySessionState = {
  applicationId: 'APP-2026-001',
  applicantName: '',
  initialized: false,
  loading: false,
  rawPrimaryJson: null,
  error: null
}
export const primaryReducer = createReducer(
  initialPrimaryState,
  on(PrimaryActions.loadPrimaryJson, (state) => ({
    ...state,
    loading: true,
    error: null
  })),
  on(PrimaryActions.loadPrimaryJsonSuccess, (state, { payload }) => ({
    ...state,
    applicationId: payload.applicationId,
    applicantName: payload.applicantName,
    loaded: true,
    loading: false,
    rawPrimaryJson: payload,
    error: null
  })),
  on(PrimaryActions.loadPrimaryJsonFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  }))
);