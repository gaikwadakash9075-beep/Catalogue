import { Routes } from '@angular/router';
import { authGuard } from '../core/guards/auth.guard';

export const BULK_IMPORT_ROUTES: Routes = [
    {
        path: 'bulk-UploadProductDetails',
        loadComponent: () => import('./import-part-details/import-part-details.component').then(c => c.ImportPartDetailsComponent),
        // canActivate: [authGuard],
    },
    {
        path: 'bulk-UploadCrossRef',
        loadComponent: () => import('./import-cross-referance/import-cross-referance.component').then(c => c.ImportCrossReferanceComponent),
        // canActivate: [authGuard],
    },
    {
        path: 'bulk-UploadEquipment',
        loadComponent: () => import('./import-equipment/import-equipment.component').then(c => c.ImportEquipmentComponent),
        // canActivate: [authGuard],
    },
    {
        path: 'bulk-UploadRelatedPart',
        loadComponent: () => import('./import-related-parts/import-related-parts.component').then(c => c.ImportRelatedPartsComponent),
        // canActivate: [authGuard],
    }
]