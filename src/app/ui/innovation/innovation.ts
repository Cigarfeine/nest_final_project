import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NasaApodResponse, NasaService } from '../../nasa.service';

@Component({
  selector: 'app-innovation',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './innovation.html',
  styleUrls: ['./innovation.css'],
})
export class InnovationComponent {
  apodData: NasaApodResponse | null = null;
  isLoading = true;
  hasError = false;

  constructor(private nasaService: NasaService) {}

  ngOnInit(): void {
    this.isLoading = true;
    this.hasError = false;

    this.nasaService.getApod().subscribe({
      next: (data) => {
        this.apodData = data;
        this.isLoading = false;
      },
      error: () => {
        this.hasError = true;
        this.isLoading = false;
      },
    });
  }
}
