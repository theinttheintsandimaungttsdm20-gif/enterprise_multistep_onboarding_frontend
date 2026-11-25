import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { of } from 'rxjs';
import { catchError, map, switchMap, withLatestFrom } from 'rxjs/operators';
import { OnboardingApiService } from '../../../../core/services/onboarding-api.service';
import { PrimaryActions } from '../../primary-session/store/primary.actions';
import { selectApplicationId } from '../../primary-session/store/primary.selectors';
import {
  selectIsAccountCompleted,
  selectSelectedAccountCount
} from '../../select-account/store/account.selectors';
import {
  selectDeclarationCheckboxCriteria,
  selectDeclarationDrift,
  selectIsDeclarationsCompleted
} from '../../declarations/store/declaration.selectors';
import { DocumentActions } from './document.actions';
import { selectRequiredDocuments } from './document.selectors';

@Injectable()
export class DocumentEffects {
  private actions$ = inject(Actions);
  private store = inject(Store);
  private api = inject(OnboardingApiService);

  submitOnboarding$ = createEffect(() =>
    this.actions$.pipe(
      ofType(DocumentActions.submitOnboarding),
      withLatestFrom(
        this.store.select(selectApplicationId),
        this.store.select(selectIsAccountCompleted),
        this.store.select(selectSelectedAccountCount),
        this.store.select(selectIsDeclarationsCompleted),
        this.store.select(selectDeclarationDrift),
        this.store.select(selectDeclarationCheckboxCriteria),
        this.store.select(selectRequiredDocuments)
      ),
      switchMap(
        ([
          ,
          applicationId,
          accountCompleted,
          selectedAccountsCount,
          declarationsCompleted,
          declarationDrift,
          criteria,
          documents
        ]) => {
          if (!accountCompleted || selectedAccountsCount === 0) {
            return of(
              DocumentActions.submitOnboardingFailure({
                error: 'Cannot submit: Step 1 (Select Account) is incomplete.'
              })
            );
          }

          if (!declarationsCompleted || declarationDrift) {
            return of(
              DocumentActions.submitOnboardingFailure({
                error: 'Cannot submit: Step 7 (Declarations) is incomplete or has unreviewed rule changes.'
              })
            );
          }

          const missingDocs = documents
            .filter((d) => d.status !== 'UPLOADED')
            .map((d) => d.docType);

          if (missingDocs.length > 0) {
            return of(
              DocumentActions.submitOnboardingFailure({
                error: `Cannot submit: Please upload all required documents (${missingDocs.join(', ')}).`
              })
            );
          }

          return this.api.loadPrimaryOnboardingJson(applicationId).pipe(
            map((latestPayload) => {
              const newlyMissingMandatory = latestPayload.declarations
                .filter((rule) => rule.mandatory && !criteria[rule.code])
                .map((rule) => rule.code);

              if (latestPayload.configDriftDetected || newlyMissingMandatory.length > 0) {
                this.store.dispatch(PrimaryActions.loadPrimaryJsonSuccess({ payload: latestPayload }));
                return DocumentActions.submitOnboardingFailure({
                  error: `Admin rule change detected! Mandatory declarations missing: [${newlyMissingMandatory.join(', ')}]. Please go back to Step 7.`
                });
              }

              return DocumentActions.submitOnboardingSuccess();
            }),
            catchError(() =>
              of(
                DocumentActions.submitOnboardingFailure({
                  error: 'Unable to verify final compliance with backend server.'
                })
              )
            )
          );
        }
      )
    )
  );
}