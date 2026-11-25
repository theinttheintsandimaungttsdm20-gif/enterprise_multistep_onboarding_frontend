import { createFeatureSelector, createSelector } from '@ngrx/store';
import { DeclarationsState } from './declaration.reducer';

export const selectDeclarationsState = createFeatureSelector<DeclarationsState>('declarations');

export const selectDeclarationRules = createSelector(
  selectDeclarationsState,
  (state) => state.rules
);

export const selectDeclarationCheckboxCriteria = createSelector(
  selectDeclarationsState,
  (state) => state.declarationCheckboxCriteria
);

export const selectIsDeclarationsCompleted = createSelector(
  selectDeclarationsState,
  (state) => {
    if (!state.declarationsCompleted || state.configDriftDetected || state.rules.length === 0) {
      return false;
    }

    const allMandatoryAccepted = state.rules
      .filter((rule) => rule.mandatory)
      .every((rule) => !!state.declarationCheckboxCriteria[rule.code]);

    return allMandatoryAccepted;
  }
);

export const selectDeclarationDrift = createSelector(
  selectDeclarationsState,
  (state) => state.configDriftDetected
);

export const selectDeclarationError = createSelector(
  selectDeclarationsState,
  (state) => state.errorMessage
);