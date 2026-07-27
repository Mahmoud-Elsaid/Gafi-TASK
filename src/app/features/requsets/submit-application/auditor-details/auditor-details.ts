import { Component, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { AuditorService } from '../services/auditor.service';
import { UploadFileService } from '../../../../core/services/upload-file.service';

@Component({
  selector: 'app-auditor-details',
  standalone: false,
  templateUrl: './auditor-details.html',
  styleUrl: './auditor-details.scss',
})
export class AuditorDetails {



  fb = inject(FormBuilder);
  auditorService = inject(AuditorService);
  uploadFileService = inject(UploadFileService)

  selectedFile: File | null = null;
  uploadedFileUrl = '';

  auditorForm = this.fb.group({
  name: ['', Validators.required],
  address: ['', Validators.required],
  phone: ['', Validators.required],
  documentType: ['', Validators.required],
  registryNumber: ['', Validators.required],
  certificateUrl: ['']
});

documentTypes = [
  { value: 'ACCEPTANCE', label: 'ACCEPTANCE' },
  { value: 'EXTRACT', label: 'EXTRACT'},
] as const;

ngOnInit() {
  const requestId = Number(sessionStorage.getItem('requestId'));
  this.auditorService.getAuditorDraft(requestId)
    .subscribe(res => {
      console.log('Draft:', res);

      if (res?.data) {
        this.auditorForm.patchValue(res.data);
        console.log(  "mahmoud" ,res?.data)
      }
    });
}

onFileSelected(event: Event) {
  const input = event.target as HTMLInputElement;
  if (!input.files?.length) {
    return;
  }
  this.selectedFile = input.files[0];
  this.uploadFile();
}


uploadFile() {

  if (!this.selectedFile) {
    return;
  }
  this.uploadFileService.uploadFile(this.selectedFile, 'auditDocumentUrl')
      .subscribe({
        next: (res) => {
          console.log(res);
          this.uploadedFileUrl = res.data;
          this.auditorForm.patchValue({
            certificateUrl: res.data,

          });
        },
        error: (err) => {
          console.log(err);
        }
      });
  }

  submitAuditorDetails(){
    const requestId = Number(sessionStorage.getItem('requestId'));
    const payload = this.auditorForm.value


  console.log('payload', payload);

  this.auditorService.saveAuditorData(requestId, payload)
    .subscribe({
      next: res => {
        console.log('saved', res);
        this.auditorForm.reset()
      },
      error: err => {
        console.log(err);
      }
    });
  }

}
