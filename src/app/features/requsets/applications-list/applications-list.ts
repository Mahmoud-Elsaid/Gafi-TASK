import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { ApplicationListService } from './Services/application-list.service';
import { Root } from './models/applications';
import { Router } from '@angular/router';
import { StorageService } from '../../../core/services/storage.service';
import { ToasterService } from '../../../core/services/tostar-service.service';

@Component({
  selector: 'app-applications-list',
  standalone: false,
  templateUrl: './applications-list.html',
  styleUrl: './applications-list.scss',
})
export class ApplicationsList {

  applications: Root[] = [];

  ApplicationListService = inject(ApplicationListService)
  router =inject(Router)
  cdr=inject(ChangeDetectorRef);
  StorageService = inject(StorageService)
    toster = inject(ToasterService)


  ngOnInit(): void {
    this.ApplicationListService.getDraftRequests().subscribe({
      next:(res)=>{
        console.log(" draft reqs " , res.data)

        this.applications = res.data.content;
        console.log( "mahmoud" , this.applications);
        this.cdr.markForCheck();
      },
      error:(err)=>{
        console.log("appli" , err)
        this.toster.error(
                ' حدث خطأ ',
                '  لم يتم جلب البيانات   بنجاح   '
              );
      }
    });
  }


  onRowClick(reqId:number){
    console.log(reqId)
    sessionStorage.setItem(
          'requestId',
          reqId.toString()
        );
        this.router.navigate(['/requests/submit']);
  }


}
