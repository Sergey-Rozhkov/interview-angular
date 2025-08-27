import {NgModule} from '@angular/core';

import {AppComponent} from './app.component';
import {MovieComponent} from './components/movie/movie.component';
import {MoviesListComponent} from './components/movies-list/movies-list.component';
import {ReactiveFormsModule} from "@angular/forms";
import {AsyncPipe, NgForOf, NgIf} from "@angular/common";
import {BrowserModule} from "@angular/platform-browser";
import {CardComponent} from './components/card/card.component';

@NgModule({
  declarations: [AppComponent, MovieComponent, MoviesListComponent, CardComponent],
  bootstrap: [AppComponent],
  imports: [
    ReactiveFormsModule,
    NgIf,
    NgForOf,
    AsyncPipe,
    BrowserModule
  ]
})
export class AppModule {
}
