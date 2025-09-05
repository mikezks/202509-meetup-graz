import { Component, signal } from '@angular/core';
import { Control, FieldValidationResult, form, required, schema, submit, validate } from '@angular/forms/signals';
import { initialPassenger, Passenger } from '../../logic-passenger';

// (3) Form Logic: Schema w/ validators, disabled, readonly, hidden, etc.
const passengerSchema = schema<Passenger>(passengerPath => {
    required(passengerPath.name);
    validate(passengerPath.passengerStatus, ({ value, field }) => {
      const validStatus = ['A', 'C'];
      if (!validStatus.includes(value())) {
        return {
          kind: 'passengerStatus',
          field: field()
        } as FieldValidationResult;
      }

      return undefined;
    });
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
  private passenger = signal(initialPassenger);

  // (2) Form State: Meta Data valid, dirty, touched, etc.
  protected editForm = form(this.passenger, passengerSchema);

  protected isSubmitting = this.editForm().submitting;

  protected save(): void {
    console.log(this.editForm().value());
  }

  async submit(): Promise<void> {
    let resolve: (value: unknown) => void;

    setTimeout(() => {
      resolve(undefined);
      console.log('resolved');
    }, 5_000);

    await submit(this.editForm, async field => {
      await new Promise(r => resolve = r);

      return [{
        kind: 'passengerStatus',
        field: field.passengerStatus
      }];
    });
  }
}
