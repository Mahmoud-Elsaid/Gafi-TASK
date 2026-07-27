import { Component, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { LegalAdvisorService } from '../services/legal-advisor.service';
import { UploadFileService } from '../../../../core/services/upload-file.service';
// import { legalAdvisorService } from '../services/legalAdvisor.service';


interface ILawyerDegree {
  active: boolean;
  code: string;
  id: number;
  nameAr: string;
  nameEn: string;
}

@Component({
  selector: 'app-legal-advisor-details',
  standalone: false,
  templateUrl: './legal-advisor-details.html',
  styleUrl: './legal-advisor-details.scss',
})


export class LegalAdvisorDetails {

  fb = inject(FormBuilder);
  legalAdvisorService = inject(LegalAdvisorService);
  uploadFileService = inject(UploadFileService)

  selectedFile: File | null = null;
  uploadedFileUrl = '';
  LAWYER_DEGREE: ILawyerDegree[] = [];
  legalAdvisorForm = this.fb.group({
      name: ['', Validators.required],
      address: ['', Validators.required],
      lawyerDegreeId: ['', Validators.required],
      identityDocumentUrl: [''],
      gender: ['', Validators.required],
});

documentTypes = [
  { value: 'ACCEPTANCE', label: 'ACCEPTANCE' },
  { value: 'EXTRACT', label: 'EXTRACT'},
] as const;




    ngOnInit() {
      this.legalAdvisorService.getLayerIdentity('LAWYER_DEGREE').subscribe({
          next: (res: ILawyerDegree[]) => {
              console.log('LAWYER_DEGREE', res);
              this.LAWYER_DEGREE = res
              console.log("skdk" , this.LAWYER_DEGREE)
            },
            error: err => {
              console.log(err);
            }
      });

      const requestId = Number(sessionStorage.getItem('requestId'));
      this.legalAdvisorService.getLegalAdvisorDraft(requestId)
        .subscribe(res => {
          console.log(' legal  Draft:', res);
          if (res?.data) {
            this.legalAdvisorForm.patchValue(res.data);
            console.log(  " legal mahmoud" ,res?.data)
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
                this.legalAdvisorForm.patchValue({
                  identityDocumentUrl: res.data
                });
              },
              error: (err) => {
                console.log(err);
              }
            });
        }


    submitLegalAdvisorDetails(){

        console.log(this.legalAdvisorForm.value);
        const requestId = Number(sessionStorage.getItem('requestId'));
        const payload = this.legalAdvisorForm.value

        this.legalAdvisorService.saveLegalAdvisorData(requestId, payload)
          .subscribe({
            next: res => {
              console.log('saved', res);
              this.legalAdvisorForm.reset()
            },
            error: err => {
              console.log(err);
            }
          });
    }



}
