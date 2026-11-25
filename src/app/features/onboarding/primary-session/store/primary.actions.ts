import { createActionGroup, props } from '@ngrx/store';
import { PrimaryOnboardingPayload } from '../../../../core/models/primary-onboarding.model';

export const PrimaryActions = createActionGroup({
  source: 'Primary Onboarding Session',
  events: {
    'Load Primary Json': props<{ applicationId: string }>(),
    'Load Primary Json Success': props<{ payload: PrimaryOnboardingPayload }>(),
    'Load Primary Json Failure': props<{ error: string }>()
  }
});