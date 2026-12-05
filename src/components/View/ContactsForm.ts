import { Form, IFormData } from './Form';
import { IEvents } from '../base/Events';

export interface IContactsFormData extends IFormData {
    email: string;
    phone: string;
}

export class ContactsForm extends Form<IContactsFormData> {
    constructor(container: HTMLElement, events: IEvents) {
        super(container, events);
    }

    set email(value: string) {
        this.inputs.email.value = value;
    }

    set phone(value: string) {
        this.inputs.phone.value = value;
    }
}
