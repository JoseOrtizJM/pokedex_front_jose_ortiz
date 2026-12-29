import {
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  Output,
  ViewChild
} from '@angular/core';

@Component({
  selector: 'app-confirmar-eliminar',
  standalone: true,
  templateUrl: './confirmar-eliminar.component.html',
  styleUrl: './confirmar-eliminar.component.css'
})
export class ConfirmarEliminarComponent implements AfterViewInit {
  @Input({ required: true }) nombre!: string;
  @Output() confirmar = new EventEmitter<void>();
  @Output() cancelar = new EventEmitter<void>();

  @ViewChild('dialogo') private dialogo!: ElementRef<HTMLDialogElement>;

  ngAfterViewInit(): void {
    this.dialogo.nativeElement.showModal();
  }
}
