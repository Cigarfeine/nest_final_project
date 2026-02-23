import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, timeout, of } from 'rxjs';

export interface NasaApodResponse {
  date: string;
  explanation: string;
  media_type: string;
  title: string;
  url: string;
  hdurl?: string;
}

@Injectable({
  providedIn: 'root',
})
export class NasaService {
  private readonly apiUrl = 'https://api.nasa.gov/planetary/apod';
  private readonly apiKey = 'DEMO_KEY';

  constructor(private http: HttpClient) {}

  getApod(): Observable<NasaApodResponse> {
    return this.http
      .get<NasaApodResponse>(this.apiUrl, {
        params: { api_key: this.apiKey },
      })
      .pipe(
        timeout(10000),
        catchError(() =>
          of({
            date: '2026-01-01',
            explanation:
              'Sample Astronomy Picture of the Day shown because the NASA API is not reachable in this environment.',
            media_type: 'image',
            title: 'Sample Galaxy Image',
            url: 'https://apod.nasa.gov/apod/image/1901/CrescentEarthMoon_AP12_960.jpg',
            hdurl: 'https://apod.nasa.gov/apod/image/1901/CrescentEarthMoon_AP12_960.jpg',
          })
        )
      );
  }
}
