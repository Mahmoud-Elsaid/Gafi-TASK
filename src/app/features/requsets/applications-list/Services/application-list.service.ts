import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Environment } from '../../../../../Environment/environment';

@Injectable({
  providedIn: 'root',
})
export class ApplicationListService {

  http = inject(HttpClient);
  api = Environment.baseurl;

  private getHeaders() {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }

  getDraftRequests(body: any) {
    return this.http.post<any>(
      `${this.api}/gafi-cpcr/establishment/request-search`,
      body,
      {
        headers: this.getHeaders()
      }
    );
  }
}
