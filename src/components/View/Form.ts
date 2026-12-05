// Закрывает: пункты 6, 12, 13, 14, 15.
// Дополнительно: не эмитит submit, если кнопка заблокирована моделью

import { Component } from '../base/Component';
import { IEvents } from '../base/Events';
import { ensureElement } from '../../utils/utils';

export interface IFormData {
    errors: string;
    submitDisabled: boolean;
}

export abstract class Form<T extends IFormData = IFormData> extends Component<T> {
    protected submitButton: HTMLButtonElement;
    protected _errors: HTMLElement;
    protected inputs: Record<string, HTMLInputElement> = {};

    protected constructor(container: HTMLElement, protected events: IEvents) {
        super(container);

        this.submitButton = ensureElement<HTMLButtonElement>('button[type="submit"]', this.container);
        this._errors = ensureElement<HTMLElement>('.form__errors', this.container);

        this.container.querySelectorAll<HTMLInputElement>('.form__input').forEach((input) => {
            if (input.name) {
                this.inputs[input.name] = input;
                input.addEventListener('input', () => {
                    this.events.emit('form:input', { name: input.name, value: input.value });
                });
            }
        });

        this.container.addEventListener('submit', (event) => {
            event.preventDefault();

            if (this.submitButton.disabled) return;

            const formName = this.container.getAttribute('name');
            if (formName) {
                this.events.emit(`${formName}:submit`);
            }
        });
    }

    set errors(value: string) {
        this._errors.textContent = value;
    }

    set submitDisabled(value: boolean) {
        this.submitButton.disabled = value;
    }
}
