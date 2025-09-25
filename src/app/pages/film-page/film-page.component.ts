import { Component, OnInit } from '@angular/core';
import { Film } from '../../models/film.model';
import { FILMS } from '../../constants/films.constants';
import { ActivatedRoute, Router } from '@angular/router';
import { FilmService } from '../../services/film.service';

@Component({
  selector: 'app-film-page',
  templateUrl: './film-page.component.html',
  styleUrl: './film-page.component.css'
})
export class FilmPageComponent implements OnInit {
  public films!: Film[];
  public film!: Film;
  constructor(
    private _activeRoute: ActivatedRoute,
    private _router: Router,
    private _filmService: FilmService
  ) { }

  ngOnInit(): void {
    const id = this._activeRoute.snapshot.paramMap.get('id');
    this._initFilm(Number(id))
    this.films = this._filmService.getFullFilms;
  }

  private _initFilm(id: number) {
    const findFilm = this.films.find(film => film.id === id);
    if (findFilm) {
      this.film = findFilm;
    }
    else {
      this._router.navigate(['/']);
    }
  }
}
