import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators
} from '@angular/forms';
import { debounceTime, map } from 'rxjs';

import { Entrenador, NuevoPokemon, Pokemon, Tipo } from '../../modelos/pokemon.modelo';
import { EtiquetaTipoComponent } from '../etiqueta-tipo/etiqueta-tipo.component';
import { SpritePokemonComponent } from '../sprite-pokemon/sprite-pokemon.component';

function entero(control: AbstractControl): ValidationErrors | null {
  return control.value === null || Number.isInteger(control.value) ? null : { entero: true };
}

function noVacio(control: AbstractControl): ValidationErrors | null {
  return control.value.trim() ? null : { required: true };
}

// Fecha local en formato AAAA-MM-DD, el que usa <input type="date">
function fechaDeHoy(): string {
  const hoy = new Date();
  const mes = String(hoy.getMonth() + 1).padStart(2, '0');
  const dia = String(hoy.getDate()).padStart(2, '0');
  return `${hoy.getFullYear()}-${mes}-${dia}`;
}

@Component({
  selector: 'app-formulario-pokemon',
  standalone: true,
  imports: [EtiquetaTipoComponent, ReactiveFormsModule, SpritePokemonComponent],
  templateUrl: './formulario-pokemon.component.html',
  styleUrl: './formulario-pokemon.component.css'
})
export class FormularioPokemonComponent {
  private readonly fb = inject(FormBuilder);

  @Input({ required: true }) entrenador!: Entrenador;
  @Input({ required: true }) tipos: Tipo[] = [];
  // Pokémon que ya están en la Pokédex, para completar sus datos
  @Input({ required: true }) catalogo: Pokemon[] = [];
  @Input() guardando = false;
  @Input() errores: string[] = [];
  @Output() guardar = new EventEmitter<NuevoPokemon>();
  @Output() cancelar = new EventEmitter<void>();

  readonly hoy = fechaDeHoy();
  conocido = false;

  readonly formulario = this.fb.group({
    nombre: this.fb.nonNullable.control('', [noVacio, Validators.maxLength(100)]),
    numeroPokedex: this.fb.control<number | null>(null, [
      Validators.min(1),
      Validators.max(1025),
      entero
    ]),
    tipoIds: this.fb.nonNullable.control<number[]>([], Validators.required),
    nivel: this.fb.control<number | null>(1, [
      Validators.required,
      Validators.min(1),
      Validators.max(100),
      entero
    ]),
    hp: this.fb.control<number | null>(null, [
      Validators.required,
      Validators.min(1),
      Validators.max(255),
      entero
    ]),
    fechaCaptura: this.fb.control<string | null>(this.hoy, control =>
      control.value && control.value > this.hoy ? { futura: true } : null
    )
  });

  readonly vistaPrevia = toSignal(
    this.formulario.valueChanges.pipe(
      debounceTime(300),
      map(() => {
        const { nombre, numeroPokedex } = this.formulario.getRawValue();
        return { nombre, numeroPokedex };
      })
    ),
    { initialValue: { nombre: '', numeroPokedex: null } }
  );

  constructor() {
    this.formulario.controls.nombre.valueChanges
      .pipe(takeUntilDestroyed())
      .subscribe(nombre => this.completar(nombre));
  }

  alternarTipo(id: number): void {
    const control = this.formulario.controls.tipoIds;
    control.setValue(
      control.value.includes(id) ? control.value.filter(t => t !== id) : [...control.value, id]
    );
    control.markAsTouched();
  }

  enviar(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    const datos = this.formulario.getRawValue();
    this.guardar.emit({
      ...datos,
      nombre: datos.nombre.trim(),
      nivel: datos.nivel!,
      hp: datos.hp!,
      fechaCaptura: datos.fechaCaptura || null,
      entrenadorId: this.entrenador.id
    });
  }

  mensaje(campo: keyof typeof this.formulario.controls): string {
    const control = this.formulario.controls[campo];
    const error = control.errors;

    if (!error || !control.touched) {
      return '';
    }
    if (error['required']) {
      return campo === 'tipoIds' ? 'Elige al menos un tipo.' : 'Este campo es obligatorio.';
    }
    if (error['maxlength']) {
      return 'No puede pasar de 100 caracteres.';
    }
    if (error['min']) {
      return `El mínimo es ${error['min'].min}.`;
    }
    if (error['max']) {
      return `El máximo es ${error['max'].max}.`;
    }
    if (error['futura']) {
      return 'No puede ser una fecha futura.';
    }
    return 'Debe ser un número entero.';
  }

  // Si el Pokémon ya está en la Pokédex, usa sus mismos datos y los bloquea
  private completar(nombre: string): void {
    const { numeroPokedex, hp, tipoIds } = this.formulario.controls;
    const buscado = nombre.trim().toLowerCase();
    const pokemon = this.catalogo.find(p => p.nombre.toLowerCase() === buscado);

    if (pokemon) {
      numeroPokedex.setValue(pokemon.numeroPokedex);
      hp.setValue(pokemon.hp);
      tipoIds.setValue(pokemon.tipos.map(tipo => tipo.id));
      [numeroPokedex, hp, tipoIds].forEach(control => control.disable());
    } else if (this.conocido) {
      [numeroPokedex, hp, tipoIds].forEach(control => {
        control.enable();
        control.reset();
      });
    }

    this.conocido = !!pokemon;
  }
}
