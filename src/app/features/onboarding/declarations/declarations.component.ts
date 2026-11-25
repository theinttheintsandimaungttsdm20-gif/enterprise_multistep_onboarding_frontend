import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { SaveActionType } from '../../../core/models/primary-onboarding.model';
import { PrimaryActions } from '../primary-session/store/primary.actions';
import { DeclarationActions } from './store/declaration.actions';
import {
  selectDeclarationCheckboxCriteria,
  selectDeclarationDrift,
  selectDeclarationError,
  selectDeclarationRules
} from './store/declaration.selectors';

@Component({
  selector: 'app-declarations',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div style="max-width: 720px; margin: 2rem auto; font-family: sans-serif;">
      <h2>Step 7/9: Corporate Declarations</h2>
      <p style="color: #555;">
        Own NgRx slice (<code>declarations</code>) backed by live Spring Boot validation.
      </p>

      <div *ngIf="driftDetected$ | async"
           style="background: #fff3cd; border: 1px solid #ffeeba; padding: 1rem; margin-bottom: 1rem; border-radius: 6px;">
        <strong>Admin Rule Change Detected:</strong>
        Declaration requirements were updated since your draft was saved. Please review before continuing.
        <button (click)="dismissDrift()" style="margin-left: 1rem;">OK</button>
      </div>

      <div *ngIf="error$ | async as error"
           style="background: #f8d7da; color: #721c24; padding: 1rem; margin-bottom: 1rem; border-radius: 6px;">
        {{ error }}
      </div>

      <div *ngIf="rules$ | async as rules">
        <div *ngIf="criteria$ | async as criteria">
          <div *ngFor="let rule of rules"
               style="border: 1px solid #ddd; padding: 1rem; margin-bottom: 0.75rem; border-radius: 6px;">
            <label style="display: flex; align-items: flex-start; gap: 0.75rem; cursor: pointer;">
              <input
                type="checkbox"
                [checked]="criteria[rule.code]"
                (change)="onToggle(rule.code, $event)"
                style="margin-top: 4px;"
              />
              <span>
                {{ rule.label }}
                <span *ngIf="rule.mandatory" style="color: #d93025; font-weight: bold;"> * (Mandatory)</span>
                <span *ngIf="!rule.mandatory" style="color: #666;"> (Optional - triggers Tax Document)</span>
              </span>
            </label>
          </div>
        </div>
      </div>

      <div style="display: flex; justify-content: space-between; margin-top: 1.5rem;">
        <div style="display: flex; gap: 0.5rem;">
          <button (click)="goBack()" style="padding: 0.6rem 1rem;">← Back</button>
          <button (click)="reloadFromBackend()" style="padding: 0.6rem 1rem;">Refresh Rules</button>
        </div>

        <div style="display: flex; gap: 0.75rem;">
          <button (click)="submit('SAVE_AND_EXIT')" style="padding: 0.6rem 1rem;">Save and Exit</button>
          <button (click)="submit('SAVE_DRAFT')" style="padding: 0.6rem 1rem;">Save Draft</button>
          <button (click)="submit('SAVE_AND_CONTINUE')"
                  style="padding: 0.6rem 1.4rem; background: #1a73e8; color: white; border: none; border-radius: 4px;">
            Save & Continue →
          </button>
        </div>
      </div>
    </div>
  `
})
export class DeclarationsComponent {
  private store = inject(Store);
  private router = inject(Router);

  rules$ = this.store.select(selectDeclarationRules);
  criteria$ = this.store.select(selectDeclarationCheckboxCriteria);
  driftDetected$ = this.store.select(selectDeclarationDrift);
  error$ = this.store.select(selectDeclarationError);

  onToggle(code: string, event: Event): void {
    const checked = (event.target as HTMLInputElement).checked;
    this.store.dispatch(DeclarationActions.toggleDeclarationCheckbox({ code, checked }));
  }

  submit(action: SaveActionType): void {
    this.store.dispatch(DeclarationActions.saveDeclarations({ action }));
  }

  dismissDrift(): void {
    this.store.dispatch(DeclarationActions.dismissDriftAlert());
  }

  reloadFromBackend(): void {
    this.store.dispatch(PrimaryActions.loadPrimaryJson({ applicationId: 'APP-2026-001' }));
  }

  goBack(): void {
    this.router.navigate(['/onboarding/select-account']);
  }
}