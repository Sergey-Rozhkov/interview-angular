import {ChangeDetectionStrategy, Component, EventEmitter, Input, Output} from '@angular/core';
import {IMovie} from "../../interfaces/movie.interface";

@Component({
  selector: 'app-movie',
  templateUrl: './movie.component.html',
  styleUrls: ['./movie.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MovieComponent {
  @Input() movie!: IMovie;

  @Output() toggleStatus = new EventEmitter<IMovie>();
  @Output() delete = new EventEmitter<number>();

  onToggleStatus(): void {
    const updatedMovie = {...this.movie, isOnline: !this.movie.isOnline};
    this.toggleStatus.emit(updatedMovie);
  }

  onDelete(): void {
    this.delete.emit(this.movie.id);
  }
}
