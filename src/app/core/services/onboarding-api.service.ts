import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import {
  DeclarationApiResponse,
  DeclarationUpdateRequest,
  PrimaryOnboardingPayload
} from '../models/primary-onboarding.model';

@Injectable({ providedIn: 'root' })
export class OnboardingApiService {
  private http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:8080/api/v1';

  private getAuthHeaders(): HttpHeaders {
    return new HttpHeaders({
      Authorization: 'Basic ' + btoa('applicant:pass123'),
      'Content-Type': 'application/json'
    });
  }

  /**
   * Fetches live backend declaration rules + draft state and wraps them into
   * the Primary Application JSON payload for all NgRx slices.
   */
  loadPrimaryOnboardingJson(applicationId: string): Observable<PrimaryOnboardingPayload> {
    return this.http
      .get<DeclarationApiResponse>(
        `${this.baseUrl}/onboarding/${applicationId}/declarations`,
        { headers: this.getAuthHeaders() }
      )
      .pipe(
        map((declRes) => ({
          applicationId: declRes.applicationId,
          applicantName: 'Enterprise Client Pte Ltd',
          status: declRes.status,
          accounts: [
            {
              code: 'ACC_CORP_SGD',
              name: 'Corporate Current Account',
              currency: 'SGD',
              selected: true
            },
            {
              code: 'ACC_MULTI_FX',
              name: 'Multi-Currency Trade Account',
              currency: 'USD / EUR',
              selected: false
            }
          ],
          configDriftDetected: declRes.configDriftDetected,
          declarations: declRes.declarations,
          requiredDocumentsForNextStep: declRes.requiredDocumentsForNextStep
        }))
      );
  }

  /**
   * Simulated persistence for Step 1 (Select Account)
   */
  saveSelectedAccounts(selectedCodes: string[]): Observable<{ success: boolean; selectedCodes: string[] }> {
    return of({ success: true, selectedCodes }).pipe(delay(250));
  }

  /**
   * Live Spring Boot PUT endpoint for Step 7 (Declarations)
   */
  updateDeclarations(
    applicationId: string,
    payload: DeclarationUpdateRequest
  ): Observable<DeclarationApiResponse> {
    return this.http.put<DeclarationApiResponse>(
      `${this.baseUrl}/onboarding/${applicationId}/declarations`,
      payload,
      { headers: this.getAuthHeaders() }
    );
  }
}