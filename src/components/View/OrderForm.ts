import { Form } from './Form';
import { IEvents } from '../base/Events';
import { IBuyer, TPayment } from '../../types';

export class OrderForm extends Form<IBuyer> {
    protected _paymentButtons: HTMLButtonElement[];

    constructor(container: HTMLElement, events: IEvents) {
        super(container, events);

        this._paymentButtons = Array.from(
            this.container.querySelectorAll<HTMLButtonElement>('.order__buttons .button')
        );

        this._paymentButtons.forEach((button) => {
            button.addEventListener('click', () => {
                const payment = button.name as TPayment;
                this.setPayment(payment);
                this.events.emit('order:payment-select', { payment });
            });
        });
    }

    setPayment(payment: TPayment | ''): void {
        this.container.dataset.payment = payment;
        this._paymentButtons.forEach((button) => {
            button.classList.toggle('button_alt-active', button.name === payment);
        });
    }

    setAddress(address: string): void {
        this._inputs.address.value = address;
    }

    protected handleSubmit(): void {
        const payment = this.container.dataset.payment as TPayment;
        const address = this._inputs.address.value;

        this.events.emit('order:submit', { payment, address });
    }
}
