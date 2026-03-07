import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { CommanModules } from '../../shared/commanModule/comman.shared';
import { MaterialModules } from '../../shared/matrialModule/material.shared';
import { ToastrService } from 'ngx-toastr';
import { GlobalSearchService } from '../../core/services/publicServices/globalSearch/global-search.service';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-part-list',
  imports: [MaterialModules, CommanModules],
  templateUrl: './part-list.component.html',
  styleUrl: './part-list.component.css'
})
export class PartListComponent implements OnInit {
  innerDiameterMin = 0;
  innerDiameterMax = 50;

  outerDiameterMin = 0;
  outerDiameterMax = 200;

  heightMin = 0;
  heightMax = 30;

  multiParts: any[] = [];
  multiSearchFormData: any;

  constructor(private toastr: ToastrService, private router: Router, private route: ActivatedRoute,
    private globalSearchService: GlobalSearchService, private dialog: MatDialog) { }

  ngOnInit(): void {
    // Subscribe for subsequent navigations to the same route
    // this.router.events.subscribe(event => {
    //   if (event instanceof NavigationEnd) {
    //     if (history.state['formData']) {
    //       this.multiSearchFormData = history.state['formData'];
    //       console.log('Subscribe for subsequent navigations to the same route: ', this.multiSearchFormData);
    //     }
    //   }
    // });

    // this.route.queryParams.subscribe(params => {
    //   this.multiSearchFormData = {
    //     partNumber: decodeURIComponent(params['partNumber'])
    //   };
    //   console.log('Received query params:', this.multiSearchFormData);
    // });

    this.route.queryParams.subscribe(params => {
      const partNumbers = decodeURIComponent(params['partNumber']);
      if (partNumbers) {
        this.getMultiPartDetail(partNumbers);
      } else {
        this.toastr.error('Please enter a part number with , Seperated');
      }
    });
  }

  getMultiPartDetail(partNumbers: string) {
    this.globalSearchService.multiPartSearch(true, partNumbers).subscribe({
      next: (res: any) => {
        if (res.success) {
          if (res.data.length == 0) {
            this.toastr.warning(`No Data available for searched part ${partNumbers}.`);
          }
          this.multiParts = res.data;
        } else {
          this.toastr.warning("No Data found");
        }
      },
      error: (err) => {
        console.error("Upload failed", err);
        this.toastr.error("Wrong Part-Number");
      }
    });
  }

  goToPartDetails(partData: any) {
    // this.router.navigate(['/products-details'], { state: { partData } });
    this.router.navigate(['/products-details'], { queryParams: { id: partData.partNumber } });
    // this.partDetailService.setPartData(partData);
    // this.router.navigate(['/products-details']);
  }

}
