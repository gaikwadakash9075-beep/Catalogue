import { Component, OnInit } from '@angular/core';
import { CommanModules } from '../../../shared/commanModule/comman.shared';
import { MaterialModules } from '../../../shared/matrialModule/material.shared';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-attribute-search',
  imports: [MaterialModules, CommanModules],
  templateUrl: './attribute-search.component.html',
  styleUrl: './attribute-search.component.css'
})
export class AttributeSearchComponent implements OnInit {
  attrForm!: FormGroup;
  attributeList = ['Excavator', 'Bulldozer', 'Crane'];
  filteredModels: string[] = [];

  constructor(private fb: FormBuilder, private toastr: ToastrService) { }
  ngOnInit(): void {
    this.initializeAttrFormSearchForm();
  }

  initializeAttrFormSearchForm() {
    this.attrForm = this.fb.group({
      prodcutType: this.fb.control('', [Validators.required]),
      height: this.fb.control('', [Validators.required])
    });
  }

  onAttributeChange(attribute: string) {
    if (attribute === 'Excavator') {
      this.filteredModels = ['EX100', 'EX200'];
    } else if (attribute === 'Bulldozer') {
      this.filteredModels = ['BD300', 'BD400'];
    } else if (attribute === 'Crane') {
      this.filteredModels = ['CR500', 'CR600'];
    } else {
      this.filteredModels = [];
    }

    this.attrForm.patchValue({ model: '' });
  }

  attributeSearch() {
    if (this.attrForm.valid) {
      console.log("Attr Search Form ", this.attrForm.value);
    }
  }

}
