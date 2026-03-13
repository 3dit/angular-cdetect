import { Component, ElementRef, Input, ViewChild } from '@angular/core';
import { WaterTankComponent } from '../water-tank/water-tank.component';
import { PumpComponent } from '../pump/pump.component';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-topmech',
  imports: [WaterTankComponent, PumpComponent],
  templateUrl: './topmech.component.html',
  styleUrl: './topmech.component.css'
})
export class TopMechComponent {
  pumpState: boolean = false;
  pumpClass: string = "pumpon";
  pump1Level: number = 0;
  @ViewChild('pump1Element') pump1Element!: PumpComponent;
  @ViewChild('tank1') tank1! : WaterTankComponent;
  @ViewChild('tank2') tank2! : WaterTankComponent;

  ngAfterViewInit() {
    this.pump1Element.startTimer();
  }
  
  onPumpTick(level: number) {
    console.log(level);
    this.tank1.ChangeWater(-level);
    this.tank2.ChangeWater(level);
  };

  public pump1Plus = () => {
    this.pump1Level = Math.min(100, this.pump1Level + .1);
  }

  public pump1Minus = () => {
    this.pump1Level = Math.max(0, this.pump1Level - .1);
  }

  ngOnInit() { }
}
