
import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { tap } from 'rxjs';

export const timingInterceptor: HttpInterceptorFn = (req, next) => {

  const startTime = Date.now();

  return next(req).pipe(

    tap(event => {

      if (event instanceof HttpResponse) {

        const endTime = Date.now();

        const executionTime = endTime - startTime;

        console.log(
          `${req.method} ${req.urlWithParams} completed in ${executionTime} ms`
        );

      }

    })

  );

};
