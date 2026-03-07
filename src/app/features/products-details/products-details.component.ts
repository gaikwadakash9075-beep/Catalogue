import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { CommanModules } from '../../shared/commanModule/comman.shared';
import { MaterialModules } from '../../shared/matrialModule/material.shared';
import { GlobalSearchService } from '../../core/services/publicServices/globalSearch/global-search.service';
import { PartDataSourceService } from '../../core/services/publicServices/partDataSource/part-data-source.service';
import { TitleCasePipe } from '../../core/pipes/titleCase/title-case.pipe';
import { environmentDevelopment } from '../../../environments/environment.development';

@Component({
  selector: 'app-products-details',
  imports: [RouterModule, MaterialModules, CommanModules, TitleCasePipe],
  templateUrl: './products-details.component.html',
  styleUrl: './products-details.component.css'
})
export class ProductsDetailsComponent implements OnInit {
  public imageBaseURL: string = environmentDevelopment.imageAPIURL;
  partData: any;
  productId!: string;
  isPartDeatilsAvailable: boolean = true;

  filteredEquipments: any[] = [];
  searchText: string = '';
  filteredCrossRef: any[] = [];
  crossRefFilterSearchText: string = '';

  part: any = {};
  partAttributes: any[] = [];
  attributes: any[] = [];
  crossReference: any[] = [];
  equipments: any[] = [];
  relatedParts: any[] = [];

  displayedColumns: string[] = ['manufacturer', 'manufacturer_Part_Number', 'Notes'];
  equipmentsDisplayedColumns: string[] = ['equipment', 'equipment_Type', 'engine_Model', 'engineMake', 'qty_Per_Equipment', 'engine_Emission_Norms', 'view_Parts'];

  constructor(private toastr: ToastrService, private router: Router, private route: ActivatedRoute,
    private globalSearchService: GlobalSearchService, private partDataSourceService: PartDataSourceService) {
    // const nav = this.router.getCurrentNavigation();
    // this.partData = nav?.extras?.state?.['partData'];
  }

  // get attributes() {
  //   const obj = this.partAttributes[0] || {};

  //   return Object.keys(obj).filter(key => obj[key] !== null && obj[key] !== '' && obj[key] !== undefined).map(key => {
  //     let value = obj[key];

  //     // Convert only for height and Width
  //     if ((key.toLowerCase() === 'height' || key === 'Width' || key === 'outer_Diameter' || key === 'length' || key === 'Inlet_Diameter' || key === 'outlet_Diameter' || key === 'drain_Diameter' || key === 'bottom_Cap_ID' || key === 'bottom_Cap_OD' || key === 'top_Cap_OD' || key === 'CAP_to_CAP_Height') && !isNaN(value)) {
  //       const mm = parseFloat(value);
  //       const inch = (mm / 25.4).toFixed(2); // 1 inch = 25.4 mm
  //       value = `${mm} mm (${inch} inch)`;
  //     }

  //     // ✅ Add LPA for nominal_Flow
  //     if (key === 'nominal_Flow' && !isNaN(value)) {
  //       value = `${value} LPM`;
  //     }

  //     // ✅ Add LPA for nominal_Flow
  //     if (key === 'threadSize') {
  //       value = (value).toUpperCase();
  //     }

  //     return { key, value };
  //   });

  // }

  ngOnInit(): void {
    // this.partDataSourceService.partData$.subscribe(data => {
    //   if (data) {
    //     this.partData = data;
    //     this.getPartAttributeDetail(this.partData.partNumber.toUpperCase());
    //     this.getpartDetail(this.partData.partNumber.toUpperCase());
    //   }
    // });

    this.route.queryParams.subscribe(params => {
      const id = params['id'];
      this.productId = id;
      if (id) {
        this.partGlobalSearch(params['id'].toLowerCase());
      }
    });

  }

  getPartAttributes(partNumber: string) {
    this.globalSearchService.getPartAttribute(true, partNumber).subscribe({
      next: (res: any) => {
        if (res) {
          // this.partAttributes = [{ ...res }];
          
          const obj = res;
          this.attributes = Object.keys(obj).filter(key => obj[key]).map(key => {
            let value = obj[key];
            if (['height', 'width', 'outer_Diameter', 'length', 'Inlet_Diameter', 'outlet_Diameter', 'drain_Diameter', 'bottom_Cap_ID', 'bottom_Cap_OD', 'top_Cap_OD', 'CAP_to_CAP_Height'].includes(key) && !isNaN(value)) {
              const mm = parseFloat(value);
              const inch = (mm / 25.4).toFixed(2);
              value = `${mm} mm (${inch} inch)`;
            }

            if (key === 'nominal_Flow' && !isNaN(value)) value = `${value} LPM`;
            if (key === 'threadSize') value = value.toUpperCase();
            return { key, value };
          });

        }
      },
      error: (err) => {
        console.error("Internal Server Error", err);
        // this.toastr.error("Wrong Part-Number");
      }
    });
  }

  partGlobalSearch(partNumber: string) {
    this.productId = partNumber;
    this.globalSearchService.partDetailGlobalSearch(true, partNumber).subscribe({
      next: (res: any) => {
        if (res) {
          this.isPartDeatilsAvailable = true;

          this.part.partNumber = res.data.partNumber;
          this.part.partName = res.data.partName;
          this.part.benefits = res.data.benefits;
          this.part.productComment = res.data.productComment;
          this.part.productImageURL = res.data.productImageURL;

          this.relatedParts = res.data.relatedParts;
          this.getPartAttributes(res.data.partNumber.toLowerCase());

          this.crossReference = res.data.crossReferences;
          this.filteredCrossRef = [...this.crossReference];

          this.equipments = res.data.equipments;
          this.filteredEquipments = [...this.equipments];
        }
      },
      error: (err) => {
        this.isPartDeatilsAvailable = false;
        this.part = {};
        this.partAttributes = [];
        this.crossReference = [];
        this.equipments = [];
        this.relatedParts = [];
        console.error("Internal server error", err);
        this.toastr.error("Part-details not available on searched part");
      }
    });
  }

  goToPartDetails(equipment: object) {
    const eq = equipment as { related_Part_Number: string };
    this.partGlobalSearch(eq.related_Part_Number);
  }

  viewEquipment(equipment: object) {
    const eq = equipment as { id: string };
    this.router.navigate(['/view-equipment-parts'], { queryParams: { id: eq.id } });
  }

  applyFilter() {
    const filterValue = this.searchText.toLowerCase();
    this.filteredEquipments = this.equipments.filter(eq =>
      Object.values(eq).some((val: any) =>
        String(val).toLowerCase().includes(filterValue)
      )
    );
  }

  clearFilter() {
    this.searchText = '';
    this.filteredEquipments = [...this.equipments];
  }


  crossRefFilter() {
    const filterValue = this.crossRefFilterSearchText.toLowerCase();
    this.filteredCrossRef = this.crossReference.filter(eq =>
      Object.values(eq).some((val: any) =>
        String(val).toLowerCase().includes(filterValue)
      )
    );
  }

  clearCrossRefFilter() {
    this.crossRefFilterSearchText = '';
    this.filteredCrossRef = [...this.crossReference];
  }

}
