import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { SaveActionType } from '../../../core/models/primary-onboarding.model';
import { selectDeclarationCheckboxCriteria } from '../declarations/store/declaration.selectors';
import { selectAvailableAccounts } from '../select-account/store/account.selectors';
import { DocumentActions } from './store/document.actions';
import {
  selectOnboardingSubmitError,
  selectOnboardingSubmitted,
  selectRequiredDocuments
} from './store/document.selectors';

@Component({
  selector: 'app-upload-documents',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div style="max-width: 720px; margin: 2rem auto; font-family: sans-serif;">
      <h2>Step 8/9: Upload Supporting Documents</h2>
      <p style="color: #555;">
        Dynamically populated from carried-over Step 1 & Step 7 NgRx slices.
      </p>

      <div *ngIf="draftSavedMessage"
           style="background: #e8f0fe; color: #1967d2; border: 1px solid #d2e3fc; padding: 1rem; margin-bottom: 1rem; border-radius: 6px;">
        <strong>Draft Saved:</strong> {{ draftSavedMessage }}
      </div>

      <div *ngIf="submitError$ | async as error"
           style="background: #f8d7da; color: #721c24; border: 1px solid #f5c6cb; padding: 1rem; margin-bottom: 1rem; border-radius: 6px;">
        <strong>Submission Blocked:</strong> {{ error }}
      </div>

      <div *ngIf="submitted$ | async"
           style="background: #d4edda; color: #155724; border: 1px solid #c3e6cb; padding: 1rem; margin-bottom: 1rem; border-radius: 6px;">
        <strong>Application Submitted Successfully!</strong> All commercial accounts, mandatory declarations, and required documents have been verified.
      </div>

      <div *ngFor="let doc of documents$ | async"
           style="border: 1px solid #ddd; padding: 1rem; margin-bottom: 0.75rem; border-radius: 6px; display: flex; justify-content: space-between; align-items: center;">
        <div>
          <strong>{{ doc.docType }}</strong>
          <div style="font-size: 0.9rem; color: #555;">
            Status:
            <span [style.color]="doc.status === 'UPLOADED' ? 'green' : '#d93025'">
              {{ doc.status }}
            </span>
            <span *ngIf="doc.uploadedFileName"> ({{ doc.uploadedFileName }})</span>
          </div>
        </div>

        <button (click)="simulateUpload(doc.docType)" style="padding: 0.5rem 1rem;">
          {{ doc.status === 'UPLOADED' ? 'Replace File' : 'Simulate Upload' }}
        </button>
      </div>

      <div style="display: flex; justify-content: space-between; margin-top: 1.5rem;">
        <div style="display: flex; gap: 0.5rem;">
          <button (click)="goBack()" style="padding: 0.6rem 1rem;">← Back</button>
        </div>

        <div style="display: flex; gap: 0.75rem;">
          <button (click)="submit('SAVE_AND_EXIT')" style="padding: 0.6rem 1rem;">Save and Exit</button>
          <button (click)="submit('SAVE_DRAFT')" style="padding: 0.6rem 1rem;">Save Draft</button>
          <button (click)="submit('SAVE_AND_CONTINUE')"
                  style="padding: 0.6rem 1.4rem; background: #1a73e8; color: white; border: none; border-radius: 4px; cursor: pointer;">
            Submit
          </button>
        </div>
      </div>

      <h4 style="margin-top: 1.5rem;">Carried-Over NgRx Slice Verification:</h4>
      <pre style="background: #f4f4f4; padding: 1rem; border-radius: 6px; font-size: 0.85rem;">{{
        {
          selectedAccounts: (accounts$ | async),
          declarationCriteria: (criteria$ | async)
        } | json
      }}</pre>
    </div>
  `
})
export class UploadDocumentsComponent {
  private store = inject(Store);
  private router = inject(Router);

  documents$ = this.store.select(selectRequiredDocuments);
  submitted$ = this.store.select(selectOnboardingSubmitted);
  submitError$ = this.store.select(selectOnboardingSubmitError);
  accounts$ = this.store.select(selectAvailableAccounts);
  criteria$ = this.store.select(selectDeclarationCheckboxCriteria);

  draftSavedMessage = '';

  simulateUpload(docType: string): void {
    this.draftSavedMessage = '';
    this.store.dispatch(
      DocumentActions.simulateFileUpload({
        docType,
        fileName: `${docType.toLowerCase()}_signed.pdf`
      })
    );
  }

  submit(action: SaveActionType): void {
    this.draftSavedMessage = '';

    if (action === 'SAVE_AND_CONTINUE') {
      this.store.dispatch(DocumentActions.submitOnboarding());
      return;
    }

    this.store.dispatch(DocumentActions.saveDocumentDraft({ action }));
    this.draftSavedMessage = 'Uploaded document progress has been persisted to session state.';

    if (action === 'SAVE_AND_EXIT') {
      this.router.navigate(['/onboarding/select-account']);
    }
  }

  goBack(): void {
    this.router.navigate(['/onboarding/declarations']);
  }
}