import { Injectable, inject } from '@angular/core';
import { ApiService } from '../../../../core/services/api.service';

@Injectable({
  providedIn: 'root',
})
export class LegalAdvisorService {

  private api = inject(ApiService);

  getLegalAdvisorDraft(requestId: number) {
    return this.api.get<any>(
      `/gafi-cpcr/establishment/${requestId}/section/LEGAL_ADVISOR_DATA`,

    );
  }

  saveLegalAdvisorData(requestId: number, body: any) {
    return this.api.put<any>(
      `/gafi-cpcr/establishment/${requestId}/legal-advisor`,
      body,

    );
  }

  getLayerIdentity(type:string){
    return this.api.get<any>(
      `/gafi-cpcr/lookup?setType=${type}`
      ,

    )
  }




















}
