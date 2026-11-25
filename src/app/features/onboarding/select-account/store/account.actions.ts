import { createActionGroup, emptyProps, props } from '@ngrx/store';

export const AccountActions = createActionGroup({
  source: 'Select Account Step',
  events: {
    'Toggle Account': props<{ code: string }>(),
    'Save Accounts And Continue': emptyProps(),
    'Save Accounts Success': props<{ selectedCodes: string[] }>()
  }
});