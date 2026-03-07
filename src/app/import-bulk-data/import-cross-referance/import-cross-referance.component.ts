import { Component, OnInit } from '@angular/core';
import * as XLSX from 'xlsx';
import { MaterialModules } from '../../shared/matrialModule/material.shared';
import { MatTableDataSource } from '@angular/material/table';
import { CommanModules } from '../../shared/commanModule/comman.shared';
import { CrossReferanceService } from '../../core/services/privateServices/cross-referance/cross-referance.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-import-cross-referance',
  imports: [MaterialModules, CommanModules],
  templateUrl: './import-cross-referance.component.html',
  styleUrl: './import-cross-referance.component.css'
})
export class ImportCrossReferanceComponent implements OnInit {
  crossReferance_xlsxData: any[] = [];
  selectedFileName: string | null = null;
  file: any;
  fileName: any;
  singlerow: any;
  displayedColumns: string[] = ['srno', 'partNumberID', 'manufacturer', 'manufacturer_Part_Number', 'FG_Cross_Referance', 'FGSalebalePartNo', 'Notes', 'access_Controls'];
  crossReferanceFileHeaders: string[] = ['partNumberID', 'manufacturer', 'manufacturer_Part_Number', 'FG_Cross_Referance', 'FGSalebalePartNo', 'Notes', 'access_Controls'];
  dataSource = new MatTableDataSource<any>();

  constructor(private crossReferanceService: CrossReferanceService, private toastr: ToastrService) { }

  ngOnInit(): void { }

  download() {
    const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet([], { header: this.crossReferanceFileHeaders });
    const wb: XLSX.WorkBook = { Sheets: { 'data': ws }, SheetNames: ['data'] };
    const excelBuffer: any = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
    this.saveAsExcelFile(excelBuffer, 'CrossReferance');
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
    if (this.crossReferance_xlsxData.length != 0) {
      this.dataSource = new MatTableDataSource(this.crossReferance_xlsxData);
    } else {
      this.toastr.error("Empty File Uploaded");
    }
  }

  onFileSelected(evt: any) {
    this.crossReferance_xlsxData = [];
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
        if (headers[a] != this.crossReferanceFileHeaders[a]) {
          console.log("Please upload valid format");
          this.file = "";
          break;
        }
      }

      if (this.file) {
        for (let i = 0; i < xlsxRecordsArray.length; i++) {
          let curruntRecord = xlsxRecordsArray[i];
          let singleData = {
            "partNumberID": curruntRecord['partNumberID'].toString().trim().toLowerCase(),
            "manufacturer": curruntRecord['manufacturer'].trim().toLowerCase(),
            "manufacturer_Part_Number": curruntRecord['manufacturer_Part_Number'].toString().trim().toLowerCase(),
            "FG_Cross_Referance": curruntRecord['FG_Cross_Referance'].toString().trim().toLowerCase(),
            "FGSalebalePartNo": (curruntRecord['FGSalebalePartNo']).toString().trim().toLowerCase(),
            "Notes": curruntRecord['Notes'] !== "" ? curruntRecord['Notes'].trim().toLowerCase() : null,
            "access_Controls": curruntRecord['access_Controls'] !== "" ? curruntRecord['access_Controls'].toString().trim().toLowerCase() : false,
          }
          this.crossReferance_xlsxData.push(singleData);
        }
        console.log("Cross-Referance xlsx Data, ", this.crossReferance_xlsxData);
      }
    };
    reader.readAsArrayBuffer(file);
  }

  upload() {
    if (this.crossReferance_xlsxData.length == 0) {
      this.toastr.error("Empty file uploaded");
      console.log("Empty file uploaded");
    } else {
      this.crossReferanceService.bulkUpload(this.crossReferance_xlsxData).subscribe({
        next: (res: any) => {
          if (res) {
            console.log("Cross-Referance data uploaded", res);
            this.toastr.success("Cross-Referance data uploaded");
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
