import { createActionGroup, emptyProps, props } from '@ngrx/store';

export const DocumentActions = createActionGroup({
  source: 'Upload Documents Step',
  events: {
    'Simulate File Upload': props<{ docType: string; fileName: string }>(),
    'Submit Onboarding': emptyProps(),
    'Submit Onboarding Success': emptyProps(),
    'Submit Onboarding Failure': props<{ error: string }>()
  }
});