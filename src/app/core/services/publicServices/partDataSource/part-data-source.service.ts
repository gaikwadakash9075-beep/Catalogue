import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PartDataSourceService {
  private partDataSource = new BehaviorSubject<any>(null);

  constructor() { }

  partData$ = this.partDataSource.asObservable();
  setPartData(data: any) {
    return this.partDataSource.next(data);
  }

}
