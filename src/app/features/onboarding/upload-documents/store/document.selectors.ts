import { createFeatureSelector, createSelector } from '@ngrx/store';
import { UploadDocumentsState } from './document.reducer';

export const selectDocumentsState = createFeatureSelector<UploadDocumentsState>('uploadDocuments');

export const selectRequiredDocuments = createSelector(
  selectDocumentsState,
  (state) => state.requiredDocuments
);


export const selectAllDocumentsUploaded = createSelector(
  selectRequiredDocuments,
  (docs) => docs.length > 0 && docs.every((d) => d.status === 'UPLOADED')
);

export const selectOnboardingSubmitted = createSelector(
  selectDocumentsState,
  (state) => state.submitted
);

export const selectOnboardingSubmitError = createSelector(
  selectDocumentsState,
  (state) => state.submitError
);

export const selectSavedAtUploadStep = createSelector(
  selectDocumentsState,
  (state) => state.savedAtUploadStep
);