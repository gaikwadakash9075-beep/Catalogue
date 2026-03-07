import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';
import { PublicPartDetailsService } from '../../../core/services/publicServices/partDetailsServices/public-part-details.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TitleCasePipe } from '@angular/common';
import { CommanModules } from '../../../shared/commanModule/comman.shared';
import { MaterialModules } from '../../../shared/matrialModule/material.shared';
import { RouterModule } from '@angular/router';
import { PartDetailsService } from '../../../core/services/privateServices/part-details/part-details.service';

@Component({
  selector: 'app-part-detail-dialog',
  imports: [RouterModule, MaterialModules, CommanModules],
  templateUrl: './part-detail-dialog.component.html',
  styleUrl: './part-detail-dialog.component.css'
})
export class PartDetailDialogComponent implements OnInit {
  partDetailsForm!: FormGroup;
  previewUrl: string | ArrayBuffer | null = '';
  selectedImageFile!: File | null;
  selectedPDFFile!: File | null;
  PIDBFileName: string = '';

  constructor(private fb: FormBuilder, public dialogRef: MatDialogRef<PartDetailDialogComponent>,
    private toastr: ToastrService, private privatePartDetailsService: PartDetailsService,
    @Inject(MAT_DIALOG_DATA) public part: any) {
    // console.log("data ", this.part);
  }

  ngOnInit(): void {
    this.createPartDetailsForm();

    // Show preview if editing existing image
    if (this.part?.productImageURL) {
      this.previewUrl = this.part.productImageURL;
    }
  }

  createPartDetailsForm(): void {
    this.partDetailsForm = this.fb.group({
      partNumber: [this.part ? this.part.partNumber : '', Validators.required],
      partName: [this.part ? this.part.partName : '', Validators.required],
      benefits: [this.part ? this.part.benefits : ''],
      productComment: [this.part ? this.part.productComment : ''],
      productImageURL: [''],
      PIDB: [''],
      height: [this.part ? this.part.height : ''],
      length: [this.part ? this.part.length : ''],
      width: [this.part ? this.part.width : ''],
      nominal_Flow: [this.part ? this.part.nominal_Flow : ''],
      Inlet_Diameter: [this.part ? this.part.Inlet_Diameter : ''],
      outlet_Diameter: [this.part ? this.part.outlet_Diameter : ''],
      outer_Diameter: [this.part ? this.part.outer_Diameter : ''],
      top_Cap_OD: [this.part ? this.part.top_Cap_OD : ''],
      CAP_to_CAP_Height: [this.part ? this.part.CAP_to_CAP_Height : ''],
      bottom_Cap_ID: [this.part ? this.part.bottom_Cap_ID : ''],
      bottom_Cap_OD: [this.part ? this.part.bottom_Cap_OD : ''],
      drain_Diameter: [this.part ? this.part.drain_Diameter : ''],
      engineMake: [this.part ? this.part.engineMake : ''],
      engineModel: [this.part ? this.part.engineModel : ''],
      threadSize: [this.part ? this.part.threadSize : '']
    });
  }

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.selectedImageFile = file;
      const reader = new FileReader();
      reader.onload = () => (this.previewUrl = reader.result);
      reader.readAsDataURL(file);
    }
  }

  onPIDBSelected(event: any): void {
    const file = event.target.files[0];
    if (file && file.type === 'application/pdf') {
      this.selectedPDFFile = file;
      this.PIDBFileName = file.name;
    } else {
      this.toastr.warning('Please select a valid PDF file');
    }
  }

  savePartDetails() {
    if (this.partDetailsForm.invalid) {
      this.toastr.warning('Please fill all required fields');
      return;
    }
    const updateFormData = new FormData();
    const updatePartPayload = this.partDetailsForm.value;

    // Append all text fields
    Object.keys(updatePartPayload).forEach((key) => {
      if (updatePartPayload[key] !== undefined) {
        // updateFormData.append(key, updatePartPayload[key]);
        if (key === "partNumber") {
          updateFormData.append(key, updatePartPayload[key].toLowerCase());
        } else {
          updateFormData.append(key, updatePartPayload[key]);
        }
      }
    });

    if (this.selectedImageFile) {
      updateFormData.append('partImageFile', this.selectedImageFile);
    }

    if (this.selectedPDFFile) {
      updateFormData.append('PIDB', this.selectedPDFFile);
    }

    // ✅ Debug updateFormData contents
    // for (const pair of updateFormData.entries()) {
    //   console.log(pair[0], pair[1]);
    // }

    // Update Part
    this.privatePartDetailsService.updateSinglePartDetails(this.part.partNumber, updateFormData).subscribe({
      next: () => {
        this.toastr.success('Part Updated Successfully');
        this.dialogRef.close(true);
      },
      error: () => this.toastr.error('Failed to update part')
    });

  }

  createPart() {
    if (this.partDetailsForm.invalid) {
      this.toastr.warning('Please fill all required fields');
      return;
    }
    const createPartFormData = new FormData();
    const createPartPayload = this.partDetailsForm.value;

    // Append all text fields
    Object.keys(createPartPayload).forEach((key) => {
      if (createPartPayload[key] !== null && createPartPayload[key] !== undefined && createPartPayload[key] !== '') {
        if (key === "partNumber") {
          createPartFormData.append(key, createPartPayload[key].toLowerCase());
        } else {
          createPartFormData.append(key, createPartPayload[key]);
        }
      }
    });

    if (this.selectedImageFile) {
      createPartFormData.append('partImageFile', this.selectedImageFile);
    }

    if (this.selectedPDFFile) {
      createPartFormData.append('PIDB', this.selectedPDFFile);
    }

    // ✅ Debug createPartFormData contents
    // for (const pair of createPartFormData.entries()) {
    //   console.log(pair[0], pair[1]);
    // }

    this.privatePartDetailsService.createPart(createPartFormData).subscribe({
      next: () => {
        this.toastr.success('Part created successfully');
        this.dialogRef.close(true);
      },
      error: () => this.toastr.error('Failed to create part')
    });

  }

}
