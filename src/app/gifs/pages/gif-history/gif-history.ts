import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';

@Component({
  selector: 'app-gif-history',
  imports: [],
  templateUrl: './gif-history.html',
  styleUrl: './gif-history.css',
})
export default class GifHistory {
  queryWithoutSignal: string | null = null;
  queryWithSignal = signal<string | null>(null);

  // Alternative using subscribe
  queryOld = inject(ActivatedRoute).params.subscribe((params) => {
    console.log('Subscribe', { params });

    this.queryWithoutSignal = params['query'];    // Assigning value to a normal property
    this.queryWithSignal.set(params['query']);    // Assigning value to a signal

    return params['query'];   // This return is not used
  });

  // Using toSignal to convert Observable to Signal
  query = toSignal(inject(ActivatedRoute).params.pipe(
    map((params) => {
      console.log('Signal', { params });

      return params['query'];
    })
  ),
  { initialValue: '' });    // Initial value for the signal
}
