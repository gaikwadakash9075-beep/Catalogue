import { Injectable } from '@angular/core';
import { environmentDevelopment } from '../../../../../environments/environment.development';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class RelatedPartService {
  private privateAPIBaseURL = environmentDevelopment.privateAPIURL;
  constructor(private http: HttpClient) { }

  bulkUpload(bulkUploadData: any) {
    return this.http.post(`${this.privateAPIBaseURL}/relatedpart/bulk-relatedPart`, bulkUploadData);
  }
}
