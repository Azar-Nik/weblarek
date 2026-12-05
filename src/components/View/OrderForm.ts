import { Form, IFormData } from './Form';
import { IEvents } from '../base/Events';
import { TPaymentState } from '../../types';

export interface IOrderFormData extends IFormData {
    payment: TPaymentState;
    address: string;
}

export class OrderForm extends Form<IOrderFormData> {
    protected paymentButtons: HTMLButtonElement[];

    constructor(container: HTMLElement, events: IEvents) {
        super(container, events);

        this.paymentButtons = Array.from(
            this.container.querySelectorAll<HTMLButtonElement>('.order__buttons .button')
        );

        this.paymentButtons.forEach((button) => {
            button.addEventListener('click', () => {
                this.events.emit('order:payment-select', { payment: button.name });
            });
        });
    }

    set payment(value: TPaymentState) {
        this.paymentButtons.forEach((button) => {
            button.classList.toggle('button_alt-active', button.name === value);
        });
    }

    set address(value: string) {
        this.inputs.address.value = value;
    }
}
