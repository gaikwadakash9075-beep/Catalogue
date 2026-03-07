import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environmentDevelopment } from '../../../../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class PartDetailsService {
  private privateAPIBaseURL = environmentDevelopment.privateAPIURL;

  constructor(private http: HttpClient) { }

  bulkUpload(bulkUploadData: any) {
    return this.http.post(`${this.privateAPIBaseURL}/partdetail/bulk-partDetails`, bulkUploadData);
  }

  bulkUpdate(bulkUpdateData: any) {
    return this.http.put(`${this.privateAPIBaseURL}/partdetail/bulk-update`, bulkUpdateData);
  }

  updateSinglePartDetails(partNumber: string, updatePayload: any) {
    return this.http.put(`${this.privateAPIBaseURL}/partdetail/update/${partNumber}`, updatePayload);
  }

  createPart(partDetailPayload: any) {
    return this.http.post(`${this.privateAPIBaseURL}/partdetail/add-part-detail`, partDetailPayload);
  }

}
