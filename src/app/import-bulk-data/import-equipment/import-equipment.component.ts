import { Component, OnInit } from '@angular/core';
import * as XLSX from 'xlsx';
import { MatTableDataSource } from '@angular/material/table';
import { CommanModules } from '../../shared/commanModule/comman.shared';
import { MaterialModules } from '../../shared/matrialModule/material.shared';
import { EquipmentService } from '../../core/services/privateServices/equipment/equipment.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-import-equipment',
  imports: [MaterialModules, CommanModules],
  templateUrl: './import-equipment.component.html',
  styleUrl: './import-equipment.component.css'
})
export class ImportEquipmentComponent implements OnInit {
  equipment_xlsxData: any[] = [];
  selectedFileName: string | null = null;
  file: any;
  fileName: any;
  singlerow: any;
  displayedColumns: string[] = ['srno', 'partNumberID', 'equipment', 'equipment_Type', 'engine_Model', 'engineMake', 'qty_Per_Equipment', 'engine_Emission_Norms'];
  equipmentFileHeaders: string[] = ['partNumberID', 'equipment', 'equipment_Type', 'engine_Model', 'engineMake', 'qty_Per_Equipment', 'engine_Emission_Norms'];
  dataSource = new MatTableDataSource<any>();

  constructor(private equipmentService: EquipmentService, private toastr: ToastrService) { }

  ngOnInit(): void { }

  download() {
    const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet([], { header: this.equipmentFileHeaders });
    const wb: XLSX.WorkBook = { Sheets: { 'data': ws }, SheetNames: ['data'] };
    const excelBuffer: any = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
    this.saveAsExcelFile(excelBuffer, 'Equipment');
  };

  saveAsExcelFile(buffer: any, fileName: String): void {
    const data = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    let link = document.createElement('a');
    link.setAttribute('type', 'hidden');
    link.href = window.URL.createObjectURL(data);
    link.download = `${fileName}.xlsx`;
    link.click();
    document.body.appendChild(link);
  }

  convertFile() {
    if (this.equipment_xlsxData.length != 0) {
      this.dataSource = new MatTableDataSource(this.equipment_xlsxData);
    } else {
      this.toastr.error("Empty File Uploaded");
    }
  }

  onFileSelected(evt: any) {
    this.equipment_xlsxData = [];
    const file = evt.target.files[0];
    this.selectedFileName = file.name;
    if (file) {
      this.readExcel(file);
    }
  }

  readExcel(file: File): void {
    const reader: FileReader = new FileReader();
    reader.onload = (e: any) => {
      const data: string = e.target.result;
      const workbook: XLSX.WorkBook = XLSX.read(data, { type: 'binary' });
      const sheetName: string = workbook.SheetNames[0];
      const worksheet: XLSX.WorkSheet = workbook.Sheets[sheetName];
      const xlsxRecordsArray: any[] = XLSX.utils.sheet_to_json(worksheet, { raw: true, defval: "" });
      if (xlsxRecordsArray.length == 0) {
        alert("The uploaded file has no data. Please upload a valid file.");
        return;
      }
      const headers: string[] = xlsxRecordsArray.length > 0 ? Object.keys(xlsxRecordsArray[0]) : [];
      // console.log("excelData", xlsxRecordsArray);
      // console.log("headers", headers)

      for (var a = 0; a < headers.length; a++) {
        if (headers[a] != this.equipmentFileHeaders[a]) {
          console.log("Please upload valid format");
          this.file = "";
          break;
        }
      }

      if (this.file) {
        for (let i = 0; i < xlsxRecordsArray.length; i++) {
          let curruntRecord = xlsxRecordsArray[i];
          let singleData = {
            "partNumberID": (curruntRecord['partNumberID']).toString().trim().toLowerCase(),
            "equipment": curruntRecord['equipment'] !== "" ? (curruntRecord['equipment']).toString().trim().toLowerCase() : null,
            "equipment_Type": curruntRecord['equipment_Type'] !== "" ? (curruntRecord['equipment_Type']).toString().trim().toLowerCase() : null,
            "engine_Model": curruntRecord['engine_Model'] !== "" ? (curruntRecord['engine_Model']).toString().trim().toLowerCase() : null,
            "engineMake": curruntRecord['engineMake'] !== "" ? (curruntRecord['engineMake']).toString().trim().toLowerCase() : null,
            "qty_Per_Equipment": curruntRecord['qty_Per_Equipment'] !== "" ? parseFloat(curruntRecord['qty_Per_Equipment'].toString().trim()) : null,
            "engine_Emission_Norms": curruntRecord['engine_Emission_Norms'] !== "" ? (curruntRecord['engine_Emission_Norms']).toString().trim().toLowerCase() : null
          }
          this.equipment_xlsxData.push(singleData);
        }
        console.log("Equipment xlsx Data, ", this.equipment_xlsxData);
      }
    };
    reader.readAsArrayBuffer(file);
  }

  upload() {
    if (this.equipment_xlsxData.length == 0) {
      this.toastr.error("Empty file uploaded");
      console.log("Empty file uploaded");
    } else {
      this.equipmentService.bulkUpload(this.equipment_xlsxData).subscribe({
        next: (res: any) => {
          if (res) {
            console.log("Equipment data uploaded", res);
            this.toastr.success("Equipment data uploaded");
          }
        },
        error: (err) => {
          console.error("Upload failed", err);
        },
        complete: () => {
          console.log("Upload request completed");
        }
      });
    }
  }
}
