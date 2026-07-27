import { inject, Injectable } from '@angular/core';
import { Environment } from '../../../Environment/environment';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class UploadFileService {


  http = inject(HttpClient);
  api = Environment.baseurl;

  uploadFile(file: File, filePath: string) {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('fileName', file.name);
    formData.append('filePath', filePath);
    return this.http.post<any>(
      this.api + '/gafi-cpcr/storage-minio/upload',
      formData
    );
  }
}
