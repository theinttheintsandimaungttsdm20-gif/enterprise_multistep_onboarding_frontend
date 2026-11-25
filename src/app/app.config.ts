import { ApplicationConfig, isDevMode, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { ActionReducer, MetaReducer, provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { routes } from './app.routes';
import { primaryReducer } from './features/onboarding/primary-session/store/primary.reducer';
import { PrimaryEffects } from './features/onboarding/primary-session/store/primary.effects';
import { accountReducer } from './features/onboarding/select-account/store/account.reducer';
import { AccountEffects } from './features/onboarding/select-account/store/account.effects';
import { declarationReducer } from './features/onboarding/declarations/store/declaration.reducer';
import { DeclarationEffects } from './features/onboarding/declarations/store/declaration.effects';
import { documentReducer } from './features/onboarding/upload-documents/store/document.reducer';
import { DocumentEffects } from './features/onboarding/upload-documents/store/document.effects';

const STORAGE_KEY = 'onboarding_ngrx_state';

export function sessionSyncMetaReducer(reducer: ActionReducer<any>): ActionReducer<any> {
  return (state, action) => {
    // Rehydrate state from sessionStorage when Angular initializes the store
    if (action.type === '@ngrx/store/init' || action.type === '@ngrx/effects/init') {
      const savedState = sessionStorage.getItem(STORAGE_KEY);
      if (savedState) {
        try {
          return reducer(JSON.parse(savedState), action);
        } catch {
          sessionStorage.removeItem(STORAGE_KEY);
        }
      }
    }

    const nextState = reducer(state, action);
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
    return nextState;
  };
}

export const metaReducers: MetaReducer<any>[] = [sessionSyncMetaReducer];

export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(),
    provideRouter(routes),
    provideHttpClient(),
    provideStore(
      {
        primarySession: primaryReducer,
        selectAccount: accountReducer,
        declarations: declarationReducer,
        uploadDocuments: documentReducer
      },
      { metaReducers }
    ),
    provideEffects([PrimaryEffects, AccountEffects, DeclarationEffects, DocumentEffects]),
    provideStoreDevtools({ maxAge: 25, logOnly: !isDevMode() })
  ]
};