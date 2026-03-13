import { Component, EventEmitter, Input, Output } from "@angular/core";

@Component({
  selector: "app-pump",
  imports: [],
  templateUrl: "./pump.component.html",
  styleUrl: "./pump.component.css",
})
export class PumpComponent {
  @Input() pumpLevel: number = 0;
  @Output() tick = new EventEmitter<number>();

  private timerId: ReturnType<typeof setInterval> | null = null;

  startTimer() {
    if (this.timerId) return;

    this.timerId = setInterval(() => {
      this.tick.emit(this.pumpLevel);
    }, 1000);
  }

  stopTimer() {
    if (!this.timerId) return;
    clearInterval(this.timerId);
    this.timerId = null;
  }

  ngDestroy() {
    this.stopTimer();
  }
}
