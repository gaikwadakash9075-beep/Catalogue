import { Injectable } from '@angular/core';
import { environmentDevelopment } from '../../../../../environments/environment.development';
import { HttpClient, HttpParams } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class GlobalSearchService {
  private publicAPIBaseURL = environmentDevelopment.publicAPIURL;

  constructor(private http: HttpClient) { }

  getPartDetailsByPartNumber(status: boolean, partNumber: string) {
    const params = new HttpParams()
      .set('status', status.toString())
      .set('partNumber', partNumber);
    return this.http.get(`${this.publicAPIBaseURL}/findPartDetail/getsearchbypartdetail`, { params: params });
  }

  getPartAttribute(status: boolean, partNumber: string) {
    const params = new HttpParams()
      .set('status', status.toString())
      .set('partNumber', partNumber);
    return this.http.get(`${this.publicAPIBaseURL}/findPartDetail/searchbypkid`, { params: params });
  }

  partDetailGlobalSearch(status: boolean, partNumber: string) {
    const params = new HttpParams().set('status', status.toString()).set('partNumber', partNumber);
    return this.http.get(`${this.publicAPIBaseURL}/globalsearch/dynamic`, { params: params });
  }

  multiPartSearch(status: boolean, partNumber: string) {
    const params = new HttpParams().set('status', status.toString()).set('partNumber', partNumber);
    return this.http.get(`${this.publicAPIBaseURL}/globalsearch/multi-part-search`, { params: params });
  }
}
