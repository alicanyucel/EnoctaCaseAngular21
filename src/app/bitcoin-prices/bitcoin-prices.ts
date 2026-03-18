import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Bitcoin, BitcoinPrice } from '../bitcoin';
import { Subscription, Subject } from 'rxjs';
import { tap, throttleTime } from 'rxjs/operators';

@Component({
  selector: 'app-bitcoin-prices',
  imports: [CommonModule],
  templateUrl: './bitcoin-prices.html',
  styleUrl: './bitcoin-prices.css',
})
export class BitcoinPrices implements OnInit, OnDestroy {
  bitcoinPrice: BitcoinPrice | null = null;
  highlightedCurrency: string | null = null;
  private subscription: Subscription | null = null;

  constructor(private bitcoinService: Bitcoin) {}

  ngOnInit() {
    this.subscription = this.bitcoinService.bitcoinPrice$
      .pipe(
        tap(() => {
          // Highlight all currencies on update
          this.highlightedCurrency = 'all';
          // Remove highlight after 500ms
          setTimeout(() => {
            this.highlightedCurrency = null;
          }, 500);
        })
      )
      .subscribe((price) => {
        this.bitcoinPrice = price;
      });
  }

  ngOnDestroy() {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }

  isHighlighted(): boolean {
    return this.highlightedCurrency === 'all';
  }

  formatPrice(price: number): string {
    return price.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }
}
