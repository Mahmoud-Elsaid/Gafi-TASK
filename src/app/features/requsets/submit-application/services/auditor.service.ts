import { Injectable, inject } from '@angular/core';
import { ApiService } from '../../../../core/services/api.service';

@Injectable({
  providedIn: 'root'
})
export class AuditorService {

  private api = inject(ApiService);

  getAuditorDraft(requestId: number) {
    return this.api.get<any>(
      `/gafi-cpcr/establishment/${requestId}/section/AUDITOR_DATA`,
    );
  }

  saveAuditorData(requestId: number, body: any) {
    return this.api.put<any>(
      `/gafi-cpcr/establishment/${requestId}/auditor-data`,
      body,
    );
  }

}
