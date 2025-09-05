import { Component, signal } from '@angular/core';
import { Control, form, required, schema } from '@angular/forms/signals';
import { initialPassenger, Passenger } from '../../logic-passenger';

// (3) Form Logic: Schema w/ validators, disabled, readonly, hidden, etc.
const passengerSchema = schema<Passenger>(passengerPath => {
  required(passengerPath.name)
});

@Component({
  selector: 'app-passenger-edit',
  imports: [
    // (4) UI Control: Template Binding
    Control
  ],
  templateUrl: './passenger-edit.component.html'
})
export class PassengerEditComponent {
  // (1) Data Model: Writable Signal
  protected passenger = signal(initialPassenger);

  // (2) Form State: Meta Data valid, dirty, touched, etc.
  editForm = form(this.passenger, passengerSchema);

  protected save(): void {
    console.log(this.editForm().value());
  }
}
