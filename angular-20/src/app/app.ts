import {
  Component,
  ElementRef,
  AfterViewInit,
  OnInit,
  CUSTOM_ELEMENTS_SCHEMA,
  signal,
  ViewChild,
} from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements AfterViewInit {
  protected readonly title = signal('angular-20');

  @ViewChild('modal', { static: false }) modal!: ElementRef;

  ngAfterViewInit() {
    console.log(this.modal.nativeElement.open);
  }

  openModal() {
    if (this.modal) {
      console.log(this.modal.nativeElement.open);
      this.modal.nativeElement.show();
    }
  }
}
