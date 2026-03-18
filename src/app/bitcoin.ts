import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, interval, Observable } from 'rxjs';
import { switchMap, tap, catchError } from 'rxjs/operators';
import { of } from 'rxjs';

export interface BitcoinPrice {
  USD: number;
  GBP: number;
  EUR: number;
}

@Injectable({
  providedIn: 'root',
})
export class Bitcoin {
  private bitcoinPriceSubject = new BehaviorSubject<BitcoinPrice | null>(null);
  bitcoinPrice$ = this.bitcoinPriceSubject.asObservable();

  constructor(private http: HttpClient) {
    this.startRefreshing();
  }

  private startRefreshing() {
    interval(5000)
      .pipe(
        switchMap(() => this.fetchBitcoinPrice()),
        tap((price) => this.bitcoinPriceSubject.next(price)),
        catchError(() => of(null))
      )
      .subscribe();

    this.fetchBitcoinPrice()
      .pipe(tap((price) => this.bitcoinPriceSubject.next(price)))
      .subscribe();
  }

  private fetchBitcoinPrice(): Observable<BitcoinPrice> {
    return this.http.get<any>('https://api.coindesk.com/v1/bpi/currentprice.json').pipe(
      switchMap((data) => {
        return of({
          USD: data.bpi.USD.rate_float,
          GBP: data.bpi.GBP.rate_float,
          EUR: data.bpi.EUR.rate_float,
        });
      }),
      catchError(() => of({ USD: 0, GBP: 0, EUR: 0 }))
    );
  }
}
