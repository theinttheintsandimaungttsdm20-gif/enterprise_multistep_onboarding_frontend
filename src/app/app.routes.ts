import { Routes } from '@angular/router';
import { accountStepGuard, declarationStepGuard } from './core/guards/step-flow.guard';
import { DeclarationsComponent } from './features/onboarding/declarations/declarations.component';
import { SelectAccountComponent } from './features/onboarding/select-account/select-account.component';
import { UploadDocumentsComponent } from './features/onboarding/upload-documents/upload-documents.component';

export const routes: Routes = [
  { path: '', redirectTo: 'onboarding/select-account', pathMatch: 'full' },
  { path: 'onboarding/select-account', component: SelectAccountComponent },
  {
    path: 'onboarding/declarations',
    component: DeclarationsComponent,
    canActivate: [accountStepGuard]
  },
  {
    path: 'onboarding/upload-documents',
    component: UploadDocumentsComponent,
    canActivate: [declarationStepGuard]
  }
];