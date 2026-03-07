import { Injectable } from '@angular/core';
import { environmentDevelopment } from '../../../../../environments/environment.development';
import { HttpClient, HttpParams } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class EquipmentSearchService {
  private publicAPIBaseURL = environmentDevelopment.publicAPIURL;

  constructor(private http: HttpClient) { }

  getEequipmentDeatilsById(status: boolean, equipmentId: number) {
    const params = new HttpParams().set('status', status.toString()).set('id', equipmentId);
    return this.http.get(`${this.publicAPIBaseURL}/findequipments/search-equipmentbyid`, { params: params });
  }
}
