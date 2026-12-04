import { Component } from '../base/Component';
import { IEvents } from '../base/Events';
import { TValidationErrors } from '../../types';
import { ensureElement } from '../../utils/utils';

export abstract class Form<T extends object> extends Component<T> {
    protected _submitButton: HTMLButtonElement;
    protected _errors: HTMLElement;
    protected _inputs: Record<string, HTMLInputElement> = {};

    constructor(container: HTMLElement, protected events: IEvents) {
        super(container);

        this._submitButton = ensureElement<HTMLButtonElement>('button[type="submit"]', this.container);
        this._errors = ensureElement<HTMLElement>('.form__errors', this.container);

        this.container.querySelectorAll<HTMLInputElement>('.form__input').forEach((input) => {
            if (input.name) {
                this._inputs[input.name] = input;
                input.addEventListener('input', () => {
                    this.events.emit('form:input', { name: input.name, value: input.value });
                });
            }
        });

        this.container.addEventListener('submit', (event) => {
            event.preventDefault();
            this.handleSubmit();
        });
    }

    setErrors(errors: TValidationErrors<T>): void {
        const messages = Object.values(errors).filter(
            (message): message is string => Boolean(message)
        );

        this._errors.textContent = messages.join(', ');
        this._submitButton.disabled = messages.length > 0;
    }

    clearErrors(): void {
        this._errors.textContent = '';
        this._submitButton.disabled = false;
    }

    protected abstract handleSubmit(): void;
}
