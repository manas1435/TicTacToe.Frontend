import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { GameState } from '../models/game-state';
import { MoveRequest } from '../models/move-request';
import { Scoreboard } from '../models/scoreboard';

@Injectable({
  providedIn: 'root',
})
export class GameService {
  private apiUrl = 'https://localhost:7199/api';

  constructor(private http: HttpClient) {}

  createGame(mode: number): Observable<GameState> {
    return this.http.post<GameState>(`${this.apiUrl}/Games`, { mode });
  }

  getGame(id: string): Observable<GameState> {
    return this.http.get<GameState>(`${this.apiUrl}/Games/${id}`);
  }

  makeMove(id: string, move: MoveRequest): Observable<GameState> {
    return this.http.post<GameState>(`${this.apiUrl}/Games/${id}/moves`, move);
  }

  undo(id: string): Observable<GameState> {
    return this.http.post<GameState>(`${this.apiUrl}/Games/${id}/undo`, {});
  }

  reset(id: string): Observable<GameState> {
    return this.http.post<GameState>(`${this.apiUrl}/Games/${id}/reset`, {});
  }

  getScoreboard(): Observable<Scoreboard> {
    return this.http.get<Scoreboard>(`${this.apiUrl}/Scoreboard`);
  }
}
