import { createReducer, on } from '@ngrx/store';
import { DocumentUploadItem } from '../../../../core/models/primary-onboarding.model';
import { DeclarationActions } from '../../declarations/store/declaration.actions';
import { PrimaryActions } from '../../primary-session/store/primary.actions';
import { DocumentActions } from './document.actions';

export interface UploadDocumentsState {
  requiredDocuments: DocumentUploadItem[];
  submitting: boolean;
  submitted: boolean;
  submitError: string | null;
}

export const initialDocumentsState: UploadDocumentsState = {
  requiredDocuments: [],
  submitting: false,
  submitted: false,
  submitError: null
};

export const documentReducer = createReducer(
  initialDocumentsState,

  on(PrimaryActions.loadPrimaryJsonSuccess, (state, { payload }) => ({
    ...state,
    requiredDocuments: payload.requiredDocumentsForNextStep.map((docType) => ({
      docType,
      uploadedFileName: null,
      status: 'PENDING'
    })),
    submitted: false,
    submitError: null
  })),

  on(DeclarationActions.saveDeclarationsSuccess, (state, { response }) => ({
    ...state,
    requiredDocuments: response.requiredDocumentsForNextStep.map((docType) => {
      const existing = state.requiredDocuments.find((d) => d.docType === docType);
      return existing
        ? existing
        : { docType, uploadedFileName: null, status: 'PENDING' };
    }),
    submitted: false,
    submitError: null
  })),

  on(DocumentActions.simulateFileUpload, (state, { docType, fileName }) => ({
    ...state,
    requiredDocuments: state.requiredDocuments.map((doc) =>
      doc.docType === docType
        ? { ...doc, uploadedFileName: fileName, status: 'UPLOADED' }
        : doc
    ),
    submitError: null
  })),

  on(DocumentActions.submitOnboarding, (state) => ({
    ...state,
    submitting: true,
    submitted: false,
    submitError: null
  })),

  on(DocumentActions.submitOnboardingSuccess, (state) => ({
    ...state,
    submitting: false,
    submitted: true,
    submitError: null
  })),

  on(DocumentActions.submitOnboardingFailure, (state, { error }) => ({
    ...state,
    submitting: false,
    submitted: false,
    submitError: error
  }))
);