import { Component } from '@angular/core';

@Component({
  selector: 'app-red-component',
  imports: [],
  standalone: true,
  template: `
    <div style="display: flex; justify-content: center;">
      <div style="{{ this.styleObject }}">
        <ng-content></ng-content>
      </div>
    </div>
  `,
  styleUrl: './red.component.css',
})
export class RedComponent {
  styleObject = {
    color: 'orange',
    backgroundColor: 'gray',
    fontSize: '25px',
    fontWeight: 'bold',
    width: '300px',
    height: '120px',
    alignContent: 'center',
  };
}
