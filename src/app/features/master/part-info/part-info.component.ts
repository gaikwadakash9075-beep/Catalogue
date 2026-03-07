import { Component, OnInit } from '@angular/core';
import { CommanModules } from '../../../shared/commanModule/comman.shared';
import { MaterialModules } from '../../../shared/matrialModule/material.shared';
import { RouterModule } from '@angular/router';
import { PublicPartDetailsService } from '../../../core/services/publicServices/partDetailsServices/public-part-details.service';
import { ToastrService } from 'ngx-toastr';
import { MatDialog } from '@angular/material/dialog';
import { PartDetailDialogComponent } from '../../dialogComponent/part-detail-dialog/part-detail-dialog.component';
import { environmentDevelopment } from '../../../../environments/environment.development';

@Component({
  selector: 'app-part-info',
  imports: [RouterModule, MaterialModules, CommanModules],
  templateUrl: './part-info.component.html',
  styleUrl: './part-info.component.css'
})
export class PartInfoComponent implements OnInit {
  public imageBaseURL: string = environmentDevelopment.imageAPIURL;
  parts: any[] = [];
  loading = true;
  searchText: string = '';
  filteredParts: any[] = [];

  constructor(private toastr: ToastrService, private partDetailsService: PublicPartDetailsService, private dialog: MatDialog) { }

  ngOnInit() {
    this.fetchParts();
  }

  fetchParts() {
    this.partDetailsService.getParts().subscribe({
      next: (res: any) => {
        if (res) {
          this.parts = res;
          this.loading = false;
          this.filteredParts = [...this.parts];
        }
      },
      error: (err) => {
        this.loading = false;
        console.error("Internal server error", err);
        this.toastr.error("Internal server error");
      }
    });
  }

  filterParts() {
    const filterValue = this.searchText.toLowerCase();
    this.filteredParts = this.parts.filter(eq =>
      Object.values(eq).some((val: any) =>
        String(val).toLowerCase().includes(filterValue)
      )
    );
  }

  clearFilterParts() {
    this.searchText = '';
    this.filteredParts = [...this.parts];
  }

  updatePartDeatil(part: any) {
    const dialogRef = this.dialog.open(PartDetailDialogComponent, {
      width: '750px',
      height: '500px',
      disableClose: true,
      data: part
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.fetchParts();
      }
    });
  }

  addNewPart() {
    const dialogRef = this.dialog.open(PartDetailDialogComponent, {
      width: '750px',
      height: '500px',
      disableClose: true
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.fetchParts();
      }
    });
  }



}
