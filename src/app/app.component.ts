import { Component, OnInit } from '@angular/core';
import { GameService } from './services/game.service';
import { GameState } from './models/game-state';
import { Scoreboard } from './models/scoreboard';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent implements OnInit {
  game?: GameState;
  scoreboard?: Scoreboard;

  constructor(private gameService: GameService) {}
  ngOnInit(): void {
    this.loadScoreboard();
  }

  createGame() {
    this.gameService.createGame(0).subscribe({
      next: (response) => {
        console.log(response);
        this.game = response;
      },
      error: (error) => {
        console.error(error);
      },
    });
  }

  makeMove(cellIndex: number) {
    if (!this.game) {
      return;
    }

    this.gameService
      .makeMove(this.game.id, {
        player: this.game.currentPlayer,
        cellIndex: cellIndex,
      })
      .subscribe({
        next: (response) => {
          this.game = response;

          if (response.status !== 0) {
            this.loadScoreboard();
          }
        },
        error: (error) => {
          console.error(error);
          alert(error.error);
        },
      });
  }

  undo() {
    if (!this.game) {
      return;
    }

    this.gameService.undo(this.game.id).subscribe({
      next: (response) => {
        this.game = response;
      },
      error: (error) => {
        alert(error.error);
      },
    });
  }

  reset() {
    if (!this.game) {
      return;
    }

    this.gameService.reset(this.game.id).subscribe({
      next: (response) => {
        this.game = response;
      },
      error: (error) => {
        alert(error.error);
      },
    });
  }

  loadScoreboard() {
    this.gameService.getScoreboard().subscribe({
      next: (response) => {
        this.scoreboard = response;
      },
    });
  }
}
