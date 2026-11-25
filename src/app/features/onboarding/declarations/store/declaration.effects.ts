import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { of } from 'rxjs';
import { catchError, map, switchMap, tap, withLatestFrom } from 'rxjs/operators';
import { OnboardingApiService } from '../../../../core/services/onboarding-api.service';
import { PrimaryActions } from '../../primary-session/store/primary.actions';
import { selectApplicationId } from '../../primary-session/store/primary.selectors';
import { DeclarationActions } from './declaration.actions';
import { selectDeclarationCheckboxCriteria } from './declaration.selectors';

@Injectable()
export class DeclarationEffects {
  private actions$ = inject(Actions);
  private api = inject(OnboardingApiService);
  private store = inject(Store);
  private router = inject(Router);

  saveDeclarations$ = createEffect(() =>
    this.actions$.pipe(
      ofType(DeclarationActions.saveDeclarations),
      withLatestFrom(
        this.store.select(selectApplicationId),
        this.store.select(selectDeclarationCheckboxCriteria)
      ),
      switchMap(([{ action }, applicationId, selections]) =>
        this.api.updateDeclarations(applicationId, { action, selections }).pipe(
          map((response) => DeclarationActions.saveDeclarationsSuccess({ response, action })),
          catchError((err) => {
            const errorCode = err?.error?.errorCode;
            const message = err?.error?.message || 'Failed to save declarations.';
            const isConfigDrift = err.status === 409 || errorCode === 'CONFIG_CHANGED_DETECTED';

            if (isConfigDrift) {
              this.store.dispatch(PrimaryActions.loadPrimaryJson({ applicationId }));
            }

            return of(
              DeclarationActions.saveDeclarationsFailure({ error: message, isConfigDrift })
            );
          })
        )
      )
    )
  );

  navigateAfterSave$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(DeclarationActions.saveDeclarationsSuccess),
        tap(({ action }) => {
          if (action === 'SAVE_AND_CONTINUE') {
            this.router.navigate(['/onboarding/upload-documents']);
          } else if (action === 'SAVE_AND_EXIT') {
            this.router.navigate(['/onboarding/select-account']);
          }
        })
      ),
    { dispatch: false }
  );
}