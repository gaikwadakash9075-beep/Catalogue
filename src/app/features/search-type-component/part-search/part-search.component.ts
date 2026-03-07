import { Component, OnInit } from '@angular/core';
import { CommanModules } from '../../../shared/commanModule/comman.shared';
import { MaterialModules } from '../../../shared/matrialModule/material.shared';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { MatDialogRef } from '@angular/material/dialog';
import { PartDetailsService } from '../../../core/services/privateServices/part-details/part-details.service';

@Component({
  selector: 'app-part-search',
  imports: [MaterialModules, CommanModules],
  templateUrl: './part-search.component.html',
  styleUrl: './part-search.component.css'
})
export class PartSearchComponent implements OnInit {
  partForm!: FormGroup;

  constructor(private fb: FormBuilder, private toastr: ToastrService, private router: Router,
    private dialogRef: MatDialogRef<PartSearchComponent>, private partDetailService: PartDetailsService) { }

  ngOnInit(): void {
    this.partSearchForm();
  }

  partSearchForm() {
    this.partForm = this.fb.group({
      partNumber: this.fb.control('', [Validators.required])
    });
  }

  searchPart() {
    if (this.partForm.valid) {
      const partData = this.partForm.value;
      // this.router.navigate(['/products-details'], { state: { partData } });

      this.router.navigate(['/products-details'], { queryParams: { id: partData.partNumber } });
      this.dialogRef.close();

      // this.partDetailService.setPartData(partData);
      // this.router.navigate(['/products-details']);
      // this.dialogRef.close();
    }
  }

}
