import { Component, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { LegalAdvisorService } from '../services/legal-advisor.service';
import { UploadFileService } from '../../../../core/services/upload-file.service';
import { ToasterService } from '../../../../core/services/tostar-service.service';
import Swal from 'sweetalert2';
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
  toster = inject(ToasterService)



  selectedFile: File | null = null;
  uploadedFileUrl = '';
  LAWYER_DEGREE: ILawyerDegree[] = [];
  legalAdvisorForm = this.fb.group({
      name: ['', Validators.required],
      address: ['', Validators.required],
      lawyerDegreeId: ['', Validators.required],
      identityDocumentUrl: ['', Validators.required ],
      gender: ['',Validators.required],
});

documentTypes = [
  { value: 'ACCEPTANCE', label: ' اقرار قبول تعيين ' },
  { value: 'EXTRACT', label: ' مستخرج '},
] as const;

genderTypes = [
  { value: 'MALE', label: ' ذكر ' },
  { value: 'FEMALE', label: 'انثي '},
] as const;

pdfUrl:any = ''




    ngOnInit() {
      this.legalAdvisorService.getLayerIdentity('LAWYER_DEGREE').subscribe({
          next: (res: ILawyerDegree[]) => {
              console.log('LAWYER_DEGREE', res);
              this.LAWYER_DEGREE = res
              console.log("skdk" , this.LAWYER_DEGREE)
            },
            error: err => {
              console.log(err);
              this.toster.error(
                ' حدث خطأ ',
                '  لم يتم جلب درجه المحامي بنجاح   '
              );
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
        if(this.legalAdvisorForm.invalid ){
          this.toster.warning(
              'حدث خطأ',
                  '  يجب ادخال الحقول المطلوبه    '
            )
          this.legalAdvisorForm.markAllAsTouched();
          return
        }
        this.legalAdvisorService.saveLegalAdvisorData(requestId, payload)
          .subscribe({
            next: res => {
              console.log('saved', res);
              this.toster.success(
            'تم الحفظ',
            'تم حفظ البيانات بنجاح'
          )
            },
            error: err => {
              console.log(err);
              this.toster.error(
            'حدث خطأ',
            'لم يتم حفظ البيانات'
          );
            }
          });

    }

    canDeactivate(): Promise<boolean> {
          if (!this.legalAdvisorForm.dirty) {
            return Promise.resolve(true);
          }
          return this.toster.confirmLeavePage();
      }





}
