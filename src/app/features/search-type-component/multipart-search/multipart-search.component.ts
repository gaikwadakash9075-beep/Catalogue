import { Component, OnInit } from '@angular/core';
import { CommanModules } from '../../../shared/commanModule/comman.shared';
import { MaterialModules } from '../../../shared/matrialModule/material.shared';
import { ToastrService } from 'ngx-toastr';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-multipart-search',
  imports: [MaterialModules, CommanModules],
  templateUrl: './multipart-search.component.html',
  styleUrl: './multipart-search.component.css'
})
export class MultipartSearchComponent implements OnInit {
  multiSearchForm!: FormGroup;
  constructor(private fb: FormBuilder, private toastr: ToastrService, private router: Router,
    private dialogRef: MatDialogRef<MultipartSearchComponent>) { }

  ngOnInit(): void {
    this.initializeMultiSearchForm();
  }

  initializeMultiSearchForm() {
    this.multiSearchForm = this.fb.group({
      partNumber: this.fb.control('', [Validators.required])
    });
  }

  multiSearch() {
    if (this.multiSearchForm.valid) {
      const multiSearchFormData = this.multiSearchForm.value;
      // this.router.navigate(['/part-list'], { state: { formData: multiSearchFormData }});
      const partNumbers = multiSearchFormData.partNumber.split(',').map((p: any) => p.trim().toLowerCase()).filter((p: any) => p); // remove empty strings
      
      if (partNumbers.length > 5) {
        this.toastr.error('You can select maximum 5 part numbers only');
        return;
      }
      this.router.navigate(['/part-list'], {
        queryParams: { partNumber: partNumbers }
      });
      this.dialogRef.close();
    } else {
      this.toastr.error('Please enter a part number with , Seperated');
    }
  }

}
