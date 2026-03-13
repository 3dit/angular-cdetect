import { Component } from '@angular/core';
import { TTTComponent } from '../ttt/ttt.component';
import { CellState } from 'src/models';

@Component({
  selector: 'app-game',
  imports: [TTTComponent],
  templateUrl: './game.component.html',
  styleUrl: './game.component.css',
})
export class GameComponent {
  board: CellState[] = new Array(9).fill('');
  evenTurn : boolean = true;
  current!: CellState;
  
  public handleCellClicked = (index: number) => {
    console.log('game: cell clicked');
    this.current = this.evenTurn ? 'x' : 'o';
    console.log('current is ', this.current);
    this.board[index] = this.current;
    if(this.isWinner()) {
      console.log(`${this.current} is a winner!`);
    }
    this.evenTurn = ! this.evenTurn;
  }

  public isWinner = () => {
    return this.threeWin(0, 4, 8) || this.threeWin(2 ,4 ,6)
        || this.threeWin(0, 1, 2) || this.threeWin(3, 4, 5) || this.threeWin(6, 7, 8)
        || this.threeWin(0, 3, 6) || this.threeWin(1, 4, 7) || this.threeWin(2, 5, 8);
  }
  public threeWin = (index1 : number, index2 : number, index3 : number) => {
    console.log('threeWin', index1, index2, index3, this.current, 'board', this.board[index1], this.board[index2], this.board[index3]);
    return this.board[index1] === this.board[index2] && this.board[index2] === this.board[index3] && this.board[index3] == this.current;
  }
}
