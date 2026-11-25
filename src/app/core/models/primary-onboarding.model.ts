export type SaveActionType = 'SAVE_DRAFT' | 'SAVE_AND_EXIT' | 'SAVE_AND_CONTINUE';

export interface AccountOption {
  code: string;
  name: string;
  currency: string;
  selected: boolean;
}

export interface DeclarationItem {
  code: string;
  label: string;
  mandatory: boolean;
  checked: boolean;
}

export interface DocumentUploadItem {
  docType: string;
  uploadedFileName: string | null;
  status: 'PENDING' | 'UPLOADED';
}

export interface PrimaryOnboardingPayload {
  applicationId: string;
  applicantName: string;
  status: string;
  accounts: AccountOption[];
  configDriftDetected: boolean;
  declarations: DeclarationItem[];
  requiredDocumentsForNextStep: string[];
}

export interface DeclarationApiResponse {
  applicationId: string;
  status: string;
  configDriftDetected: boolean;
  declarations: DeclarationItem[];
  requiredDocumentsForNextStep: string[];
}

export interface DeclarationUpdateRequest {
  action: SaveActionType;
  selections: Record<string, boolean>;
}