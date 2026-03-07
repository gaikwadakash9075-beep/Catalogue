import { Component, DoCheck, EventEmitter, OnInit, Output } from '@angular/core';
import { MenuListItemComponent } from '../menu-list-item/menu-list-item.component';
import { MaterialModules } from '../../shared/matrialModule/material.shared';
import { menu } from '../../core/RoutesMenu/menu';
import { CommanModules } from '../../shared/commanModule/comman.shared';
import { RouterModule } from '@angular/router';
import { AuthServiceService } from '../../core/services/authService/auth-service.service';

@Component({
  selector: 'app-sidebar',
  imports: [CommanModules, RouterModule, MaterialModules, MenuListItemComponent],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent implements OnInit, DoCheck {
  opened = false;
  showSideNav!: boolean;
  menuItems: any = menu;

  // EventEmitter so parent (HomeComponent) can control it
  @Output() sidenavToggle = new EventEmitter<void>();

  constructor(private authServiceService: AuthServiceService) { }

  ngOnInit(): void { }

  ngDoCheck(): void {
    // this.showSideNav = this.authServiceService.isLoggedIn();
    this.showSideNav = true;
  }

  toggleSidenav() {
    this.opened = !this.opened;
    this.sidenavToggle.emit();
  }

  closeSidenav() {
    this.opened = false;
  }
}
