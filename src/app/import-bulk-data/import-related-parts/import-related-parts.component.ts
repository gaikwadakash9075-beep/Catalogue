import { Component, OnInit } from '@angular/core';
import * as XLSX from 'xlsx';
import { MatTableDataSource } from '@angular/material/table';
import { CommanModules } from '../../shared/commanModule/comman.shared';
import { MaterialModules } from '../../shared/matrialModule/material.shared';
import { RelatedPartService } from '../../core/services/privateServices/related-part/related-part.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-import-related-parts',
  imports: [MaterialModules, CommanModules],
  templateUrl: './import-related-parts.component.html',
  styleUrl: './import-related-parts.component.css'
})
export class ImportRelatedPartsComponent implements OnInit {
  relatedPart_xlsxData: any[] = [];
  selectedFileName: string | null = null;
  file: any;
  fileName: any;
  singlerow: any;
  displayedColumns: string[] = ['srno', 'partNumberID', 'related_Part_Name', 'related_Part_Number', 'related_Part_Image', 'related_Part_Information'];
  relatedPartFileHeaders: string[] = ['partNumberID', 'related_Part_Name', 'related_Part_Number', 'related_Part_Image', 'related_Part_Information'];
  dataSource = new MatTableDataSource<any>();

  constructor(private relatedPartService: RelatedPartService, private toastr: ToastrService) { }

  ngOnInit(): void { }

  download() {
    const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet([], { header: this.relatedPartFileHeaders });
    const wb: XLSX.WorkBook = { Sheets: { 'data': ws }, SheetNames: ['data'] };
    const excelBuffer: any = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
    this.saveAsExcelFile(excelBuffer, 'RelatedParts');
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
    if (this.relatedPart_xlsxData.length != 0) {
      this.dataSource = new MatTableDataSource(this.relatedPart_xlsxData);
    } else {
      this.toastr.error("Empty File Uploaded");
    }
  }

  onFileSelected(evt: any) {
    this.relatedPart_xlsxData = [];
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
        if (headers[a] != this.relatedPartFileHeaders[a]) {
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
            "related_Part_Name": curruntRecord['related_Part_Name'].trim().toLowerCase(),
            "related_Part_Number": curruntRecord['related_Part_Number'].toString().trim().toLowerCase(),
            "related_Part_Image": curruntRecord['related_Part_Image'] !== "" ? curruntRecord['related_Part_Image'].trim() : null,
            "related_Part_Information": curruntRecord['related_Part_Information'] !== "" ? curruntRecord['related_Part_Information'].trim().toLowerCase() : null
          }
          this.relatedPart_xlsxData.push(singleData);
        }
        console.log("Related-Part xlsx Data, ", this.relatedPart_xlsxData);
      }
    };
    reader.readAsArrayBuffer(file);
  }

  upload() {
    if (this.relatedPart_xlsxData.length == 0) {
      this.toastr.error("Empty file uploaded");
    } else {
      this.relatedPartService.bulkUpload(this.relatedPart_xlsxData).subscribe({
        next: (res: any) => {
          if (res) {
            console.log("Related-Part data uploaded", res);
            this.toastr.success("Related-Part data uploaded");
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
