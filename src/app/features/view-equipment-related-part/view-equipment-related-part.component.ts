import { Component, OnInit } from '@angular/core';
import { CommanModules } from '../../shared/commanModule/comman.shared';
import { MaterialModules } from '../../shared/matrialModule/material.shared';
import { ActivatedRoute } from '@angular/router';
import { EquipmentSearchService } from '../../core/services/publicServices/equipmentSearch/equipment-search.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-view-equipment-related-part',
  imports: [MaterialModules, CommanModules],
  templateUrl: './view-equipment-related-part.component.html',
  styleUrl: './view-equipment-related-part.component.css'
})
export class ViewEquipmentRelatedPartComponent implements OnInit {
  equipment: any = {};
  constructor(private route: ActivatedRoute, private equipmentSearchService: EquipmentSearchService, private toastr: ToastrService) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      const equipmentId = params['id'];
      if (equipmentId) {
        this.getEquipmentDeatils(equipmentId);
      }
    });
  }

  getEquipmentDeatils(equipmentId: number) {
    this.equipmentSearchService.getEequipmentDeatilsById(true, equipmentId).subscribe({
      next: (res: any) => {
        if (res.success) {
          if (!res.data || res.data.length === 0) {
            this.toastr.error("No Equipment Deatils Available");
            return;
          }
          this.equipment = res.data; // take first element
          console.log(this.equipment);
        }
      },
      error: (err) => {
        console.error("Internal server error", err);
        this.toastr.error("Internal server error");
      }
    });
  }


  parts = [
    {
      name: 'LF3959',
      details: 'Lube, Full-Flow Spin-On',
      qty: 1,
      image: 'http://localhost:3000/uploads/relatedImages/FS1251.jpg'
    },
    {
      name: 'FF5052',
      details: 'Fuel Filter Spin-On',
      qty: 1,
      image: 'http://localhost:3000/uploads/relatedImages/FS1251.jpg'
    },
    {
      name: 'FS1275',
      details: 'Fuel/Water Separator Spin-On',
      qty: 1,
      image: 'http://localhost:3000/uploads/relatedImages/FS1251.jpg'
    }
  ];
}
