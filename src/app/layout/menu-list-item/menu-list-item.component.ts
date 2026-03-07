import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NavItem } from '../../core/Models/NavItemModel/nav-item.model';
import { MaterialModules } from '../../shared/matrialModule/material.shared';
import { RouterModule } from '@angular/router';
import { CommanModules } from '../../shared/commanModule/comman.shared';

@Component({
  selector: 'app-menu-list-item',
  imports: [RouterModule, MaterialModules, CommanModules],
  templateUrl: './menu-list-item.component.html',
  styleUrl: './menu-list-item.component.css'
})
export class MenuListItemComponent {
  @Input() item!: NavItem;
  @Output() menuItemClick = new EventEmitter<void>();
  expanded = false;

  ngOnInit(): void {

  }

  toggleExpand() {
    if (this.item.children) {
      this.expanded = !this.expanded;
    } else {
      // leaf item -> emit event to close sidenav
      this.menuItemClick.emit();
    }
  }
}
