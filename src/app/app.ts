import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { Counter } from './counter/counter';
import { BitcoinPrices } from './bitcoin-prices/bitcoin-prices';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HttpClientModule, Counter, BitcoinPrices],
  templateUrl: './app-new.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Bitcoin Dashboard - ACME');
}
