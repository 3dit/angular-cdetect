import { Component } from '@angular/core';

@Component({
  selector: 'app-water-tank',
  imports: [],
  templateUrl: './water-tank.component.html',
  styleUrl: './water-tank.component.css'
})
export class WaterTankComponent {
  waterLevel: number = 100;

  GetWaterLevel() {
    let n = this.waterLevel;
    n = n * 10;
    n = parseInt(n as any);
    n = n / 10;
    return n as number;
  }
  
  ChangeWater(amount: number) {
    this.waterLevel += amount;
  }
}
