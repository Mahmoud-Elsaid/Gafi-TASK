import { inject, Injectable } from '@angular/core';
import { Environment } from '../../../../../Environment/environment';
import { HttpClient, HttpHeaders } from '@angular/common/http';

interface CreateRequestResponse {
  data: {
    id: number;
    requestNumber?: string;
  };
}

@Injectable({
  providedIn: 'root',
})
export class HomeService {

  http = inject(HttpClient);
  api = Environment.baseurl;

  createRequest() {

  const token = localStorage.getItem('token');
  const payload = {
  establishedLawId: 32,
  legalSituationId: 34,
  establishmentTypeId: 45,
  investmentNatureId: null,
  freeZoneTypeId: null,
  vip: false
};

  console.log('TOKEN:', token);

  const headers = new HttpHeaders({
    Authorization: `Bearer ${token}`
  });

  return this.http.post<CreateRequestResponse>(
    `${this.api}/gafi-cpcr/establishment/create`,
    payload,
    { headers }
  );
}
}
