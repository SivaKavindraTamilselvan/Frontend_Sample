import { Component, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html'
})
export class App {

  weather = signal<any>(null);

  constructor(private http: HttpClient) {
    this.loadWeather();
  }

  loadWeather() {
    this.http.get('http://localhost:5278/api/weather')
      .subscribe(data => {
        this.weather.set(data);
      });
  }
}