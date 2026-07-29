import { Component, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { AuditorService } from '../services/auditor.service';
import { UploadFileService } from '../../../../core/services/upload-file.service';
import { CanDeactivateComponent } from '../../../../core/models/can-deactivate.interface';
import Swal from 'sweetalert2';
import { ToasterService } from '../../../../core/services/tostar-service.service';

@Component({
  selector: 'app-auditor-details',
  standalone: false,
  templateUrl: './auditor-details.html',
  styleUrl: './auditor-details.scss',
})
export class AuditorDetails implements CanDeactivateComponent {

  fb = inject(FormBuilder);
  auditorService = inject(AuditorService);
  uploadFileService = inject(UploadFileService);
  toster = inject(ToasterService)

  selectedFile: File | null = null;
  uploadedFileUrl = '';

  auditorForm = this.fb.group({
    name: ['', Validators.required],
    address: ['', Validators.required],
    phone: ['', Validators.required],
    documentType: ['', Validators.required],
    registryNumber: ['', Validators.required],
    certificateUrl: ['', Validators.required]
  });

  documentTypes = [
    { value: 'ACCEPTANCE', label: 'ACCEPTANCE' },
    { value: 'EXTRACT', label: 'EXTRACT' },
  ] as const;

  ngOnInit() {
    const requestId = Number(sessionStorage.getItem('requestId'));

    this.auditorService.getAuditorDraft(requestId)
      .subscribe(res => {
        if (res?.data) {
          this.auditorForm.patchValue(res.data);

          // علشان الفورم بعد تحميل الداتا تعتبر محفوظة
          this.auditorForm.markAsPristine();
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
    this.uploadFileService
      .uploadFile(this.selectedFile, 'auditDocumentUrl')
      .subscribe({
        next: (res) => {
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

  submitAuditorDetails() {
    const requestId = Number(sessionStorage.getItem('requestId'));
    const payload = this.auditorForm.value;

    if (this.auditorForm.invalid) {
      this.auditorForm.markAllAsTouched();
      this.toster.warning(
        'حدث خطأ',
            '  يجب ادخال الحقول المطلوبه    '
      )
      return;
    }

    this.auditorService.saveAuditorData(requestId, payload)
      .subscribe({
        next: (res) => {
          console.log('saved', res);
          this.toster.success(
            'تم الحفظ',
            'تم حفظ البيانات بنجاح'
          )
          this.auditorForm.markAsPristine();
        },
        error: (err) => {
          this.toster.error(
            'حدث خطأ',
            'لم يتم حفظ البيانات'
          );
        }
      });
  }

  canDeactivate(): Promise<boolean> {
      if (!this.auditorForm.dirty) {
        return Promise.resolve(true);
      }
      return  this.toster.confirmLeavePage();

  }
}
