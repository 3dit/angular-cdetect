import { Component, Input } from '@angular/core';
import type { CellState } from 'src/models';

@Component({
  selector: 'app-ttt-component',
  styleUrl: './ttt.component.css',
  imports: [],
  templateUrl: './ttt.component.html',
})
export class TTTComponent {
  @Input() board!: CellState[];
  @Input() handleCellClicked : (index: number) => void = () => {};
  handleClick(index: number): void {
    this.handleCellClicked(index);
  }
}
