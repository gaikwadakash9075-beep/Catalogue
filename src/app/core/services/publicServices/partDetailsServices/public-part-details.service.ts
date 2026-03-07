import { Injectable } from '@angular/core';
import { environmentDevelopment } from '../../../../../environments/environment.development';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class PublicPartDetailsService {
  private publicAPIBaseURL = environmentDevelopment.publicAPIURL;
  constructor(private http: HttpClient) { }

  getParts() {
    return this.http.get(`${this.publicAPIBaseURL}/findPartDetail/find-parts`);
  }
  
}
