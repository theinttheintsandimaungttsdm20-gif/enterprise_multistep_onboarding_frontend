import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { combineLatest } from 'rxjs';
import { map, take } from 'rxjs/operators';
import { selectIsAccountCompleted } from '../../features/onboarding/select-account/store/account.selectors';
import { selectIsDeclarationsCompleted } from '../../features/onboarding/declarations/store/declaration.selectors';

export const accountStepGuard: CanActivateFn = () => {
  const store = inject(Store);
  const router = inject(Router);

  return store.select(selectIsAccountCompleted).pipe(
    take(1),
    map((completed) => (completed ? true : router.createUrlTree(['/onboarding/select-account'])))
  );
};

export const declarationStepGuard: CanActivateFn = () => {
  const store = inject(Store);
  const router = inject(Router);

  return combineLatest([
    store.select(selectIsAccountCompleted),
    store.select(selectIsDeclarationsCompleted)
  ]).pipe(
    take(1),
    map(([accountOk, declarationsOk]) => {
      if (!accountOk) {
        return router.createUrlTree(['/onboarding/select-account']);
      }
      if (!declarationsOk) {
        return router.createUrlTree(['/onboarding/declarations']);
      }
      return true;
    })
  );
};