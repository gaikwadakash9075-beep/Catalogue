import { Component, OnInit } from '@angular/core';
import * as XLSX from 'xlsx';
import { MaterialModules } from '../../shared/matrialModule/material.shared';
import { MatTableDataSource } from '@angular/material/table';
import { CommanModules } from '../../shared/commanModule/comman.shared';
import { PartDetailsService } from '../../core/services/privateServices/part-details/part-details.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-import-part-details',
  imports: [MaterialModules, CommanModules],
  templateUrl: './import-part-details.component.html',
  styleUrl: './import-part-details.component.css'
})
export class ImportPartDetailsComponent implements OnInit {

  partDetails_xlsxData: any[] = [];
  selectedFileName: string | null = null;
  file: any;
  fileName: any;
  singlerow: any;
  displayedColumns: string[] = ['srno', 'partNumber', 'partName', 'benefits', 'productComment', 'productImageURL', 'PIDB', 'height', 'length', 'width', 'nominal_Flow', 'outer_Diameter', 'Inlet_Diameter', 'outlet_Diameter', 'drain_Diameter', 'bottom_Cap_ID', 'bottom_Cap_OD', 'top_Cap_OD', 'CAP_to_CAP_Height', 'threadSize', 'engineMake', 'engineModel'];
  partDetailFileHeaders: string[] = ['partNumber', 'partName', 'benefits', 'productComment', 'productImageURL', 'PIDB', 'height', 'length', 'width', 'nominal_Flow', 'outer_Diameter', 'Inlet_Diameter', 'outlet_Diameter', 'drain_Diameter', 'bottom_Cap_ID', 'bottom_Cap_OD', 'top_Cap_OD', 'CAP_to_CAP_Height', 'threadSize', 'engineMake', 'engineModel'];
  dataSource = new MatTableDataSource<any>();

  constructor(private partDetailService: PartDetailsService, private toastr: ToastrService) { }

  ngOnInit(): void { }

  download() {
    const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet([], { header: this.partDetailFileHeaders });
    const wb: XLSX.WorkBook = { Sheets: { 'data': ws }, SheetNames: ['data'] };
    const excelBuffer: any = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
    this.saveAsExcelFile(excelBuffer, 'PartDetails');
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
    if (this.partDetails_xlsxData.length != 0) {
      this.dataSource = new MatTableDataSource(this.partDetails_xlsxData);
    } else {
      this.toastr.error("Empty File Uploaded");
    }
  }

  onFileSelected(evt: any) {
    this.partDetails_xlsxData = [];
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
        if (headers[a] != this.partDetailFileHeaders[a]) {
          console.log("Please upload valid format");
          this.file = "";
          break;
        }
      }

      if (this.file) {
        for (let i = 0; i < xlsxRecordsArray.length; i++) {
          let curruntRecord = xlsxRecordsArray[i];
          let singleData = {
            "partNumber": curruntRecord['partNumber'].toString().trim().toLowerCase(),
            "partName": curruntRecord['partName'].trim().toLowerCase(),
            "benefits": curruntRecord['benefits'] !== "" ? curruntRecord['benefits'].trim().toLowerCase() : null,
            "productComment": curruntRecord['productComment'] !== "" ? curruntRecord['productComment'].trim().toLowerCase() : null,
            "productImageURL": curruntRecord['productImageURL'] !== "" ? curruntRecord['productImageURL'].trim().toLowerCase() : null,
            "PIDB": curruntRecord['PIDB'] !== "" ? curruntRecord['PIDB'].trim().toLowerCase() : null,
            "height": curruntRecord['height'] !== "" ? parseFloat(curruntRecord['height'].toString().trim()) : null,
            "length": curruntRecord['length'] !== "" ? parseFloat(curruntRecord['length'].toString().trim()) : null,
            "width": curruntRecord['width'] !== "" ? parseFloat(curruntRecord['width'].toString().trim()) : null,
            "nominal_Flow": curruntRecord['nominal_Flow'] !== "" ? parseFloat(curruntRecord['nominal_Flow'].toString().trim()) : null,
            "outer_Diameter": curruntRecord['outer_Diameter'] !== "" ? parseFloat(curruntRecord['outer_Diameter'].toString().trim()) : null,
            "Inlet_Diameter": curruntRecord['Inlet_Diameter'] !== "" ? parseFloat(curruntRecord['Inlet_Diameter'].toString().trim()) : null,
            "outlet_Diameter": curruntRecord['outlet_Diameter'] !== "" ? parseFloat(curruntRecord['outlet_Diameter'].toString().trim()) : null,
            "drain_Diameter": curruntRecord['drain_Diameter'] !== "" ? parseFloat(curruntRecord['drain_Diameter'].toString().trim()) : null,
            "bottom_Cap_ID": curruntRecord['bottom_Cap_ID'] !== "" ? parseFloat(curruntRecord['bottom_Cap_ID'].toString().trim()) : null,
            "bottom_Cap_OD": curruntRecord['bottom_Cap_OD'] !== "" ? parseFloat(curruntRecord['bottom_Cap_OD'].toString().trim()) : null,
            "top_Cap_OD": curruntRecord['top_Cap_OD'] !== "" ? parseFloat(curruntRecord['top_Cap_OD'].toString().trim()) : null,
            "CAP_to_CAP_Height": curruntRecord['CAP_to_CAP_Height'] !== "" ? parseFloat(curruntRecord['CAP_to_CAP_Height'].toString().trim()) : null,
            "threadSize": curruntRecord['threadSize'] !== "" ? curruntRecord['threadSize'].trim().toLowerCase() : null,
            "engineMake": curruntRecord['engineMake'] !== "" ? curruntRecord['engineMake'].trim().toLowerCase() : null,
            "engineModel": curruntRecord['engineModel'] !== "" ? curruntRecord['engineModel'].trim().toLowerCase() : null,
          }
          this.partDetails_xlsxData.push(singleData);
        }
        console.log("Part Details xlsx Data, ", this.partDetails_xlsxData);
      }
    };
    reader.readAsArrayBuffer(file);
  }

  upload() {
    if (this.partDetails_xlsxData.length == 0) {
      this.toastr.error("Empty file uploaded");
    } else {
      this.partDetailService.bulkUpload(this.partDetails_xlsxData).subscribe({
        next: (res: any) => {
          if (res) {
            this.toastr.success("Part-Detail data uploaded");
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

  bulkUpdate() {
    if (this.partDetails_xlsxData.length == 0) {
      this.toastr.error("Empty file uploaded");
    } else {
      this.partDetailService.bulkUpdate(this.partDetails_xlsxData).subscribe({
        next: (res: any) => {
          if (res) {
            this.toastr.success("Part-Detail data updated successfully");
          }
        },
        error: (err) => {
          console.error("Update failed", err);
        },
        complete: () => {
          console.log("Update request completed");
        }
      });
    }
  }

}
