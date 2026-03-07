import { Component, CUSTOM_ELEMENTS_SCHEMA, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-catalog-home',
  imports: [],
  templateUrl: './catalog-home.component.html',
  styleUrl: './catalog-home.component.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class CatalogHomeComponent implements OnInit {

  constructor(private toastr: ToastrService) { }

  ngOnInit(): void { }

}
