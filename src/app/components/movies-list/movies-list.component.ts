import {ChangeDetectionStrategy, Component, OnInit} from '@angular/core';
import {FormControl} from '@angular/forms';
import {debounceTime, distinctUntilChanged, filter, map, startWith, switchMap} from 'rxjs/operators';
import {Observable} from 'rxjs';
import {MoviesService} from "../../services/movies.service";
import {IMovie} from "../../interfaces/movie.interface";

@Component({
  selector: 'app-movies-list',
  templateUrl: './movies-list.component.html',
  styleUrls: ['./movies-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MoviesListComponent implements OnInit {
  movies$!: Observable<IMovie[]>;
  searchControl = new FormControl<string>('');
  newMovieControl = new FormControl<string>('');

  constructor(private moviesService: MoviesService) {
  }

  ngOnInit(): void {
    this.movies$ = this.searchControl.valueChanges.pipe(
      startWith(''),
      map(value => (value ?? '').trim()),
      debounceTime(500),
      distinctUntilChanged(),
      filter(value => value.length === 0 || value.length >= 3),
      switchMap(searchTerm => this.moviesService.get(searchTerm))
    );
  }

  addMovie(): void {
    const name = this.newMovieControl.value?.trim();
    if (name && name.length >= 3) {
      this.moviesService.create(name);
      this.newMovieControl.reset();
    }
  }

  updateMovie(movie: IMovie): void {
    this.moviesService.update(movie);
  }

  deleteMovie(id: number): void {
    this.moviesService.delete(id);
  }

  setAllOnline(): void {
    this.moviesService.get().subscribe(movies => {
      movies.forEach(movie => {
        if (!movie.isOnline) {
          this.moviesService.update({...movie, isOnline: true});
        }
      });
    });
  }
}
