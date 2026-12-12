import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { BROWSER_STORAGE } from '../storage';

export const jwtInterceptor: HttpInterceptorFn = (req, next) => {

  const storage = inject(BROWSER_STORAGE);
  const token = storage.getItem('travlr-token');

  const isTripApi =
    req.url === 'http://localhost:3000/api/trips' ||
    req.url.startsWith('http://localhost:3000/api/trips/');

  const isProtectedMethod =
    ['POST', 'PUT', 'DELETE'].includes(req.method);

  if (token && isTripApi && isProtectedMethod) {

    const authenticatedRequest = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });

    return next(authenticatedRequest);
  }

  return next(req);
};