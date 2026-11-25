import { createReducer, on } from '@ngrx/store';
import { DeclarationItem } from '../../../../core/models/primary-onboarding.model';
import { PrimaryActions } from '../../primary-session/store/primary.actions';
import { DeclarationActions } from './declaration.actions';

export interface DeclarationsState {
  rules: DeclarationItem[];
  declarationCheckboxCriteria: Record<string, boolean>;
  declarationsCompleted: boolean;
  configDriftDetected: boolean;
  errorMessage: string | null;
  saving: boolean;
}

export const initialDeclarationsState: DeclarationsState = {
  rules: [],
  declarationCheckboxCriteria: {},
  declarationsCompleted: false,
  configDriftDetected: false,
  errorMessage: null,
  saving: false
};

export const declarationReducer = createReducer(
  initialDeclarationsState,

  on(PrimaryActions.loadPrimaryJsonSuccess, (state, { payload }) => {
    const criteria: Record<string, boolean> = {};
    payload.declarations.forEach((d) => {
      criteria[d.code] = d.checked;
    });

    const hasUncheckedMandatory = payload.declarations.some(
      (d) => d.mandatory && !d.checked
    );

    return {
      ...state,
      rules: payload.declarations,
      declarationCheckboxCriteria: criteria,
      declarationsCompleted: !hasUncheckedMandatory && !payload.configDriftDetected,
      configDriftDetected: payload.configDriftDetected,
      error: null
    };
  }),

  on(DeclarationActions.toggleDeclarationCheckbox, (state, { code, checked }) => ({
    ...state,
    declarationCheckboxCriteria: {
      ...state.declarationCheckboxCriteria,
      [code]: checked
    },
    declarationsCompleted: false,
    error: null
  })),

  on(DeclarationActions.saveDeclarations, (state) => ({
    ...state,
    saving: true,
    errorMessage: null
  })),

  on(DeclarationActions.saveDeclarationsSuccess, (state, { response, action }) => {
    if (action === 'SAVE_AND_EXIT') {
      return initialDeclarationsState;
    }

    return {
      ...state,
      saving: false,
      rules: response.declarations,
      declarationsCompleted: response.status === 'DECLARATIONS_COMPLETED',
      configDriftDetected: false,
      errorMessage: null
    };
  }),

  on(DeclarationActions.saveDeclarationsFailure, (state, { error, isConfigDrift }) => ({
    ...state,
    saving: false,
    configDriftDetected: !!isConfigDrift,
    errorMessage: error
  })),

  on(DeclarationActions.dismissDriftAlert, (state) => ({
    ...state,
    configDriftDetected: false
  }))
);