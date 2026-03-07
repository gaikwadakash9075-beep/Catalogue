import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';
import { CommanModules } from '../../shared/commanModule/comman.shared';
import { MaterialModules } from '../../shared/matrialModule/material.shared';
import { PartSearchComponent } from '../search-type-component/part-search/part-search.component';
import { MultipartSearchComponent } from '../search-type-component/multipart-search/multipart-search.component';
import { EquipmentSearchComponent } from '../search-type-component/equipment-search/equipment-search.component';
import { AttributeSearchComponent } from '../search-type-component/attribute-search/attribute-search.component';

@Component({
  selector: 'app-product-search',
  imports: [MaterialModules, CommanModules, AttributeSearchComponent, EquipmentSearchComponent, MultipartSearchComponent, PartSearchComponent],
  templateUrl: './product-search.component.html',
  styleUrl: './product-search.component.css'
})
export class ProductSearchComponent implements OnInit {
  constructor(private fb: FormBuilder, @Inject(MAT_DIALOG_DATA) public data: any, private toastr: ToastrService) { }
  ngOnInit(): void { }

}
