import { isPlatformBrowser } from '@angular/common';
import { inject, PLATFORM_ID } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

export const authGuard: CanActivateFn = (route, state) => {
  let router = inject(Router);
  let toastr = inject(ToastrService);
  let platformId = inject(PLATFORM_ID);

  if (isPlatformBrowser(platformId) && localStorage.getItem('token')) {
    return true;
  } else {
    if (isPlatformBrowser(platformId)) {
      toastr.warning('Unauthorized access');
      localStorage.clear();
      router.navigateByUrl('/');
      return false;
    }
    return false;
  }
};
