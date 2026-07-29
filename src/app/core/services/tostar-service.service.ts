import { Injectable } from '@angular/core';
import Swal from 'sweetalert2';

@Injectable({
  providedIn: 'root',
})
export class ToasterService {

  success(title: string, text?: string) {
    return Swal.fire({
      title,
      text,
      icon: 'success',
      confirmButtonText: 'موافق'
    });
  }


  error(title: string, text?: string) {
    return Swal.fire({
      title,
      text,
      icon: 'error',
      confirmButtonText: 'موافق'
    });
  }


  warning(title: string, text?: string) {
    return Swal.fire({
      title,
      text,
      icon: 'warning',
      confirmButtonText: 'موافق'
    });
  }


  info(title: string, text?: string) {
    return Swal.fire({
      title,
      text,
      icon: 'info',
      confirmButtonText: 'موافق'
    });
  }


  confirm(
    title: string,
    text: string,
    confirmButtonText = 'نعم',
    cancelButtonText = 'إلغاء'
  ): Promise<boolean> {

    return Swal.fire({
      title,
      text,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText,
      cancelButtonText,
      reverseButtons: true
    }).then(result => result.isConfirmed);

  }


  confirmLeavePage(): Promise<boolean> {
  return this.confirm(
    'هل أنت متأكد؟',
    'لديك تغييرات غير محفوظة، هل تريد مغادرة الصفحة؟',
    'نعم ',
    'إلغاء'
  );
}


}
