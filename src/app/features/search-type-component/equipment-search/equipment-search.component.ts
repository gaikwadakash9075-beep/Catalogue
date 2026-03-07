import { Component, OnInit } from '@angular/core';
import { CommanModules } from '../../../shared/commanModule/comman.shared';
import { MaterialModules } from '../../../shared/matrialModule/material.shared';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-equipment-search',
  imports: [MaterialModules, CommanModules],
  templateUrl: './equipment-search.component.html',
  styleUrl: './equipment-search.component.css'
})
export class EquipmentSearchComponent implements OnInit {
  equipSearchForm!: FormGroup;
  equipmentList = ['Excavator', 'Bulldozer', 'Crane'];
  filteredModels: string[] = [];

  constructor(private fb: FormBuilder, private toastr: ToastrService) { }
  ngOnInit(): void {
    this.initializeEquipSearchForm();
  }

  initializeEquipSearchForm() {
    this.equipSearchForm = this.fb.group({
      equipment: this.fb.control('', [Validators.required]),
      model: this.fb.control('', [Validators.required])
    });
  }

  onEquipmentChange(equipment: string) {
    if (equipment === 'Excavator') {
      this.filteredModels = ['EX100', 'EX200'];
    } else if (equipment === 'Bulldozer') {
      this.filteredModels = ['BD300', 'BD400'];
    } else if (equipment === 'Crane') {
      this.filteredModels = ['CR500', 'CR600'];
    } else {
      this.filteredModels = [];
    }

    this.equipSearchForm.patchValue({ model: '' });
  }

  equipSearch() {
    if (this.equipSearchForm.valid) {
      console.log("Part Search Form ", this.equipSearchForm.value);
    }
  }

}
