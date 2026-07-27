import { Injectable } from '@angular/core';
import {HttpClient,HttpParams} from '@angular/common/http';

import {Observable,throwError} from 'rxjs';

import { catchError } from 'rxjs/operators';

import { Environment } from '../../../Environment/environment';

type BaseUrlType = 'main' | 'secondary';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  constructor(private http: HttpClient) {}

  private baseUrls = {
    main: Environment.baseurl,
    secondary: Environment.baseurl2
  };

  private getBaseUrl(type: BaseUrlType = 'main'): string {
    return this.baseUrls[type];
  }

  get<T>(
    endpoint: string,
    params?: HttpParams,
    base: BaseUrlType = 'main'
  ): Observable<T> {

    return this.http.get<T>(
      `${this.getBaseUrl(base)}${endpoint}`,
      { params }
    ).pipe(
      catchError(this.handleError)
    );
  }

  post<T>(
    endpoint: string,
    body: any,
    base: BaseUrlType = 'main'
  ): Observable<T> {

    return this.http.post<T>(
      `${this.getBaseUrl(base)}${endpoint}`,
      body
    ).pipe(
      catchError(this.handleError)
    );
  }

  put<T>(
    endpoint: string,
    body: any,
    base: BaseUrlType = 'main'
  ): Observable<T> {

    return this.http.put<T>(
      `${this.getBaseUrl(base)}${endpoint}`,
      body
    ).pipe(
      catchError(this.handleError)
    );
  }

  delete<T>(
    endpoint: string,
    base: BaseUrlType = 'main'
  ): Observable<T> {

    return this.http.delete<T>(
      `${this.getBaseUrl(base)}${endpoint}`
    ).pipe(
      catchError(this.handleError)
    );
  }

  private handleError(error: any) {
    console.error(error);
    return throwError(() => error);
  }

}
