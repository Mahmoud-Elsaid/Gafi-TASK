import { Injectable, inject } from '@angular/core';
import { ApiService } from '../../../../core/services/api.service';

@Injectable({
  providedIn: 'root',
})
export class ApplicationListService {

  private api = inject(ApiService);

  getDraftRequests() {
      return this.api.post<any>(
        '/gafi-cpcr/establishment/request-search',
        {
          requestType: 'DRAFT'
        },
      );
  }
}
