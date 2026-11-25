import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { SaveActionType } from '../../../../core/models/primary-onboarding.model';

export const DocumentActions = createActionGroup({
  source: 'Upload Documents Step',
  events: {
    'Simulate File Upload': props<{ docType: string; fileName: string }>(),
    'Save Document Draft': props<{ action: SaveActionType }>(),
    'Submit Onboarding': emptyProps(),
    'Submit Onboarding Success': emptyProps(),
    'Submit Onboarding Failure': props<{ error: string }>()
  }
});