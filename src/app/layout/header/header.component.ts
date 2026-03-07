import { Component, DoCheck, EventEmitter, OnInit, Output } from '@angular/core';
import { MaterialModules } from '../../shared/matrialModule/material.shared';
import { CommanModules } from '../../shared/commanModule/comman.shared';
import { MatDialog } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';
import { ProductSearchComponent } from '../../features/product-search/product-search.component';
import { Router, RouterModule } from '@angular/router';
import { AuthServiceService } from '../../core/services/authService/auth-service.service';
import { flush } from '@angular/core/testing';

@Component({
  selector: 'app-header',
  imports: [MaterialModules, CommanModules],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent implements OnInit, DoCheck {
  showMenuIcon!: boolean;
  @Output() menuToggle = new EventEmitter<void>();

  constructor(private toastr: ToastrService, private dialog: MatDialog,
    private router: Router, private authServiceService: AuthServiceService) { }

  ngOnInit(): void {

  }

  ngDoCheck(): void {
    // this.showMenuIcon = this.authServiceService.isLoggedIn();
    this.showMenuIcon = true;
  }

  openSearchDialog() {
    const dialogRef = this.dialog.open(ProductSearchComponent, {
      disableClose: true
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
      }
    });
  }

  goHome() {
    this.router.navigate(['/']);
  }

}
