import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Environment } from '../../../../../Environment/environment';

@Injectable({
  providedIn: 'root'
})
export class AuditorService {

  http = inject(HttpClient);
  api = Environment.baseurl;


  private getHeaders() {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }

  getAuditorDraft(requestId: number) {
    return this.http.get<any>(
      `${this.api}/gafi-cpcr/establishment/${requestId}/section/AUDITOR_DATA`,
      {
        headers: this.getHeaders()
      }
    );
  }

  saveAuditorData(requestId: number, body: any) {
    return this.http.put<any>(
      `${this.api}/gafi-cpcr/establishment/${requestId}/auditor-data`,
      body,
      {
        headers: this.getHeaders()
      }
    );
  }

}
