import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { GameComponent } from './game/game.component';
import { TopMechComponent as TopMechComponent } from "./flow/topmech/topmech.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, GameComponent, TopMechComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'Angular Change Detection';
}
