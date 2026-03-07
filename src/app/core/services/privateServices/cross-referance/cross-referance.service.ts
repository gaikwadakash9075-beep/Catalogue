import { Injectable } from '@angular/core';
import { environmentDevelopment } from '../../../../../environments/environment.development';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class CrossReferanceService {

  private privateAPIBaseURL = environmentDevelopment.privateAPIURL;
  constructor(private http: HttpClient) { }

  bulkUpload(bulkUploadData: any) {
    return this.http.post(`${this.privateAPIBaseURL}/crossreferance/bulk-crossReference`, bulkUploadData);
  }
}
