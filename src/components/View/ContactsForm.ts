import { Form } from './Form';
import { IEvents } from '../base/Events';
import { IBuyer } from '../../types';

export class ContactsForm extends Form<IBuyer> {
    constructor(container: HTMLElement, events: IEvents) {
        super(container, events);
    }

    setEmail(email: string): void {
        this._inputs.email.value = email;
    }

    setPhone(phone: string): void {
        this._inputs.phone.value = phone;
    }

    protected handleSubmit(): void {
        const email = this._inputs.email.value;
        const phone = this._inputs.phone.value;

        this.events.emit('contacts:submit', { email, phone });
    }
}
