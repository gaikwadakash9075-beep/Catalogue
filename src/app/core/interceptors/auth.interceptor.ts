import { HttpInterceptorFn } from '@angular/common/http';
import { isPlatformBrowser } from '@angular/common';
import { inject, PLATFORM_ID } from '@angular/core';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  let platformId = inject(PLATFORM_ID);

  if (isPlatformBrowser(platformId) && localStorage.getItem('token')) {
    const clonedRequest = req.clone({
      setHeaders: {
        Authorization: 'Bearer ' + localStorage.getItem('token')
      }
    })
    return next(clonedRequest);
  } else {
    return next(req);
  }
};
