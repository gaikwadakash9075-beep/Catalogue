import { Component, ViewChild } from '@angular/core';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { HeaderComponent } from '../header/header.component';

@Component({
  selector: 'app-home',
  imports: [SidebarComponent, HeaderComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  // Get reference to SidebarComponent
  @ViewChild('sidebar') sidebar!: SidebarComponent;

  toggleSidebar() {
    this.sidebar.toggleSidenav(); // calls sidebar’s toggle method
  }
}
