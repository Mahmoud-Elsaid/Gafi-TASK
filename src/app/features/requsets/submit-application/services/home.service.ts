import { inject, Injectable } from '@angular/core';
import { ApiService } from '../../../../core/services/api.service';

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

  private api = inject(ApiService);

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



  return this.api.post<CreateRequestResponse>(
    '/gafi-cpcr/establishment/create',
    payload,
  );
}
}
