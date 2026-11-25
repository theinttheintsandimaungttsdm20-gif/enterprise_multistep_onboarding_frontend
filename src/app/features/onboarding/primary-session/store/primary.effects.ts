import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { catchError, map, switchMap } from 'rxjs/operators';
import { OnboardingApiService } from '../../../../core/services/onboarding-api.service';
import { PrimaryActions } from './primary.actions';

@Injectable()
export class PrimaryEffects {
  private actions$ = inject(Actions);
  private api = inject(OnboardingApiService);

  loadPrimary$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PrimaryActions.loadPrimaryJson),
      switchMap(({ applicationId }) =>
        this.api.loadPrimaryOnboardingJson(applicationId).pipe(
          map((payload) => PrimaryActions.loadPrimaryJsonSuccess({ payload })),
          catchError((err) =>
            of(PrimaryActions.loadPrimaryJsonFailure({ error: err.message }))
          )
        )
      )
    )
  );
}