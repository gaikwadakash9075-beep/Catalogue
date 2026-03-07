import { Routes } from '@angular/router';
import { authGuard } from '../core/guards/auth.guard';

export const MASTER_ROUTES: Routes = [
    {
        path: 'products-details',
        loadComponent: () => import('./products-details/products-details.component').then(c => c.ProductsDetailsComponent)
    },
    {
        path: 'part-list',
        loadComponent: () => import('./part-list/part-list.component').then(c => c.PartListComponent)
    },
    {
        path: 'view-equipment-parts',
        loadComponent: () => import('./view-equipment-related-part/view-equipment-related-part.component').then(c => c.ViewEquipmentRelatedPartComponent)
    },
    {
        path: 'part-info',
        loadComponent: () => import('./master/part-info/part-info.component').then(c => c.PartInfoComponent)
    },
]