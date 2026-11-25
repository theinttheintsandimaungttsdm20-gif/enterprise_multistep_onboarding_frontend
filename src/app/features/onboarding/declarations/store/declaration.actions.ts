import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { DeclarationApiResponse, SaveActionType } from '../../../../core/models/primary-onboarding.model';

export const DeclarationActions = createActionGroup({
  source: 'Declarations Step',
  events: {
    'Toggle Declaration Checkbox': props<{ code: string; checked: boolean }>(),
    'Save Declarations': props<{ action: SaveActionType }>(),
    'Save Declarations Success': props<{
      response: DeclarationApiResponse;
      action: SaveActionType;
    }>(),
    'Save Declarations Failure': props<{ error: string; isConfigDrift?: boolean }>(),
    'Dismiss Drift Alert': emptyProps()
  }
});