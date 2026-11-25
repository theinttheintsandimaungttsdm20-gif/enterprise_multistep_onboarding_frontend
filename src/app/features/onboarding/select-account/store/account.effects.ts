import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { map, switchMap, tap, withLatestFrom } from 'rxjs/operators';
import { OnboardingApiService } from '../../../../core/services/onboarding-api.service';
import { selectIsDeclarationsCompleted } from '../../declarations/store/declaration.selectors';
import { selectSavedAtUploadStep } from '../../upload-documents/store/document.selectors';
import { AccountActions } from './account.actions';
import { selectAvailableAccounts } from './account.selectors';

@Injectable()
export class AccountEffects {
  private actions$ = inject(Actions);
  private api = inject(OnboardingApiService);
  private store = inject(Store);
  private router = inject(Router);

  saveAccounts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AccountActions.saveAccountsAndContinue),
      withLatestFrom(this.store.select(selectAvailableAccounts)),
      switchMap(([, accounts]) => {
        const selectedCodes = accounts.filter((a) => a.selected).map((a) => a.code);
        return this.api
          .saveSelectedAccounts(selectedCodes)
          .pipe(map(() => AccountActions.saveAccountsSuccess({ selectedCodes })));
      })
    )
  );

  navigateToDeclarations$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(AccountActions.saveAccountsSuccess),
        withLatestFrom(
          this.store.select(selectSavedAtUploadStep),
          this.store.select(selectIsDeclarationsCompleted)
        ),
        tap(([, savedAtUploadStep, declarationsCompleted]) => {
          if (savedAtUploadStep && declarationsCompleted) {
            this.router.navigate(['/onboarding/upload-documents']);
          } else {
            this.router.navigate(['/onboarding/declarations']);
          }
        })
      ),
    { dispatch: false }
  );
}