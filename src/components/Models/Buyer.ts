import { IBuyer, IBuyerState, TPayment, TPaymentState, TValidationErrors } from '../../types';
import { IEvents } from '../base/Events';

export class Buyer {
    private payment: TPaymentState = '';
    private address: string = '';
    private phone: string = '';
    private email: string = '';

    constructor(protected events: IEvents) {}

    setPayment(payment: TPayment): void {
        this.payment = payment;
        this.events.emit('buyer:changed');
    }

    setAddress(address: string): void {
        this.address = address;
        this.events.emit('buyer:changed');
    }

    setPhone(phone: string): void {
        this.phone = phone;
        this.events.emit('buyer:changed');
    }

    setEmail(email: string): void {
        this.email = email;
        this.events.emit('buyer:changed');
    }

    getData(): IBuyerState {
        return {
            payment: this.payment,
            address: this.address,
            phone: this.phone,
            email: this.email
        };
    }

    getOrderData(): IBuyer | null {
        if (!this.payment) return null;
        return {
            payment: this.payment,
            address: this.address,
            phone: this.phone,
            email: this.email
        };
    }

    clear(): void {
        this.payment = '';
        this.address = '';
        this.phone = '';
        this.email = '';
        this.events.emit('buyer:changed');
    }

    validate(): TValidationErrors<IBuyerState> {
        const errors: TValidationErrors<IBuyerState> = {};

        if (!this.payment) {
            errors.payment = 'Необходимо выбрать вид оплаты';
        }
        if (!this.address.trim()) {
            errors.address = 'Необходимо указать адрес';
        }
        if (!this.email.trim()) {
            errors.email = 'Необходимо указать email';
        }
        if (!this.phone.trim()) {
            errors.phone = 'Необходимо указать телефон';
        }

        return errors;
    }
}
