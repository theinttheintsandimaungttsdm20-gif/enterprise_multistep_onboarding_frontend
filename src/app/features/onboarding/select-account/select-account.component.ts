import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { take } from 'rxjs/operators';
import { PrimaryActions } from '../primary-session/store/primary.actions';
import { selectPrimaryInitialized } from '../primary-session/store/primary.selectors';
import { AccountActions } from './store/account.actions';
import {
  selectAvailableAccounts,
  selectSelectedAccountCount
} from './store/account.selectors';

@Component({
  selector: 'app-select-account',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div style="max-width: 720px; margin: 2rem auto; font-family: sans-serif;">
      <h2>Step 1/9: Select Commercial Accounts</h2>
      <p style="color: #555;">
        Loaded from Primary Application JSON into the <code>selectAccount</code> NgRx slice.
      </p>

      <div *ngFor="let acc of accounts$ | async"
           style="border: 1px solid #ddd; padding: 1rem; margin-bottom: 0.75rem; border-radius: 6px;">
        <label style="display: flex; align-items: center; gap: 0.75rem; cursor: pointer;">
          <input type="checkbox" [checked]="acc.selected" (change)="toggle(acc.code)" />
          <span>
            <strong>{{ acc.name }}</strong> ({{ acc.currency }})
          </span>
        </label>
      </div>

      <div style="display: flex; justify-content: flex-end; margin-top: 1.5rem;">
        <button
          [disabled]="(selectedCount$ | async) === 0"
          (click)="saveAndContinue()"
          style="padding: 0.6rem 1.4rem; background: #1a73e8; color: white; border: none; border-radius: 4px; cursor: pointer;">
          Save & Continue to Declarations →
        </button>
      </div>
    </div>
  `
})
export class SelectAccountComponent implements OnInit {
  private store = inject(Store);

  accounts$ = this.store.select(selectAvailableAccounts);
  selectedCount$ = this.store.select(selectSelectedAccountCount);

  ngOnInit(): void {
    this.store
      .select(selectPrimaryInitialized)
      .pipe(take(1))
      .subscribe((initialized) => {
        if (!initialized) {
          this.store.dispatch(PrimaryActions.loadPrimaryJson({ applicationId: 'APP-2026-001' }));
        }
      });
  }

  toggle(code: string): void {
    this.store.dispatch(AccountActions.toggleAccount({ code }));
  }

  saveAndContinue(): void {
    this.store.dispatch(AccountActions.saveAccountsAndContinue());
  }
}