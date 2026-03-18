import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { interval, Subscription } from 'rxjs';

@Component({
  selector: 'app-counter',
  imports: [CommonModule],
  templateUrl: './counter.html',
  styleUrl: './counter.css',
})
export class Counter implements OnInit, OnDestroy {
  hours = 10;
  minutes = 0;
  seconds = 0;
  isRunning = false;
  private timerSubscription: Subscription | null = null;

  ngOnInit() {
    this.startTimer();
  }

  ngOnDestroy() {
    this.stopTimer();
  }

  private startTimer() {
    this.timerSubscription = interval(1000).subscribe(() => {
      if (this.isRunning) {
        this.decrementTime();
      }
    });
  }

  private stopTimer() {
    if (this.timerSubscription) {
      this.timerSubscription.unsubscribe();
    }
  }

  private decrementTime() {
    if (this.seconds > 0) {
      this.seconds--;
    } else if (this.minutes > 0) {
      this.minutes--;
      this.seconds = 59;
    } else if (this.hours > 0) {
      this.hours--;
      this.minutes = 59;
      this.seconds = 59;
    } else {
      this.isRunning = false;
    }
  }

  incrementHours() {
    this.hours++;
  }

  decrementHours() {
    if (this.hours > 0) {
      this.hours--;
    }
  }

  incrementMinutes() {
    this.minutes++;
    if (this.minutes >= 60) {
      this.minutes = 59;
    }
  }

  decrementMinutes() {
    if (this.minutes > 0) {
      this.minutes--;
    }
  }

  incrementSeconds() {
    this.seconds++;
    if (this.seconds >= 60) {
      this.seconds = 59;
    }
  }

  decrementSeconds() {
    if (this.seconds > 0) {
      this.seconds--;
    }
  }

  toggleTimer() {
    this.isRunning = !this.isRunning;
  }

  getPaddedValue(value: number): string {
    return String(value).padStart(2, '0');
  }
}
