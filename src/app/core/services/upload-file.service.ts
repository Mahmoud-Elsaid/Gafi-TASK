import { inject, Injectable } from '@angular/core';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root',
})
export class UploadFileService {
  private api = inject(ApiService);

  uploadFile(file: File, filePath: string) {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('fileName', file.name);
    formData.append('filePath', filePath);

    return this.api.post<any>(
      '/gafi-cpcr/storage-minio/upload',
      formData
    );
  }
}
