import {Injectable} from '@angular/core';
import {BehaviorSubject, Observable} from 'rxjs';
import {map} from 'rxjs/operators';
import {IMovie} from "../interfaces/movie.interface";
import {MOCK_MOVIES} from "../mocks/mock-movies";

@Injectable({
  providedIn: 'root'
})
export class MoviesService {
  private moviesSubject = new BehaviorSubject<IMovie[]>(MOCK_MOVIES);

  get(searchName: string = ''): Observable<IMovie[]> {
    return this.moviesSubject.pipe(
      map(movies => movies.filter(movie => movie.name.toLowerCase().includes(searchName.toLowerCase())))
    );
  }

  create(name: string): void {
    const currentMovies = this.moviesSubject.value;
    const newMovie: IMovie = {
      id: this.generateId(currentMovies),
      name,
      isOnline: false
    };
    this.moviesSubject.next([...currentMovies, newMovie]);
  }

  update(updatedMovie: IMovie): void {
    const currentMovies = this.moviesSubject.value;
    const index = currentMovies.findIndex(m => m.id === updatedMovie.id);
    if (index > -1) {
      currentMovies[index] = {...updatedMovie};
      this.moviesSubject.next([...currentMovies]);
    }
  }

  delete(id: number): void {
    const currentMovies = this.moviesSubject.value;
    const updatedMovies = currentMovies.filter(movie => movie.id !== id);
    this.moviesSubject.next(updatedMovies);
  }

  private generateId(movies: IMovie[]): number {
    return movies.length ? Math.max(...movies.map(m => m.id)) + 1 : 1;
  }
}
