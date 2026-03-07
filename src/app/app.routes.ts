import { Routes } from '@angular/router';
import { ProductsDetailsComponent } from './features/products-details/products-details.component';
import { CatalogHomeComponent } from './features/catalog-home/catalog-home.component';

export const routes: Routes = [
    {
        path: '',
        component: CatalogHomeComponent,
    },
    {
        path: '',
        loadChildren: () => import('./import-bulk-data/bulk-import.routes').then(rm => rm.BULK_IMPORT_ROUTES),
    },
    {
        path: '',
        loadChildren: () => import('./features/master.routes').then(MASTER_R => MASTER_R.MASTER_ROUTES),
    }
];
