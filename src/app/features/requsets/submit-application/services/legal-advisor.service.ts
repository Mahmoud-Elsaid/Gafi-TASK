import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Environment } from '../../../../../Environment/environment';

@Injectable({
  providedIn: 'root',
})
export class LegalAdvisorService {



  http = inject(HttpClient);
  api = Environment.baseurl;

  private getHeaders() {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }

  getLegalAdvisorDraft(requestId: number) {
    return this.http.get<any>(
      `${this.api}/gafi-cpcr/establishment/${requestId}/section/LEGAL_ADVISOR_DATA`,
      {
        headers: this.getHeaders()
      }
    );
  }

  saveLegalAdvisorData(requestId: number, body: any) {
    return this.http.put<any>(
      `${this.api}/gafi-cpcr/establishment/${requestId}/legal-advisor`,
      body,
      {
        headers: this.getHeaders()
      }
    );
  }

  getLayerIdentity(type:string){
    return this.http.get<any>(
      `${this.api}/gafi-cpcr/lookup`+`?setType=${type}`
      ,
      {
        headers: this.getHeaders()
      }
    )
  }

}
