import { Component } from '../base/Component';
import { ensureElement } from '../../utils/utils';

interface IModalData {
    content: HTMLElement;
}

export class Modal extends Component<IModalData> {
    protected _content: HTMLElement;
    protected closeButton: HTMLButtonElement;

    private escHandler = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
            this.close();
        }
    };

    constructor(container: HTMLElement) {
        super(container);

        this._content = ensureElement<HTMLElement>('.modal__content', this.container);
        this.closeButton = ensureElement<HTMLButtonElement>('.modal__close', this.container);

        this.closeButton.addEventListener('click', () => this.close());

        this.container.addEventListener('click', (event) => {
            if (event.target === this.container) {
                this.close();
            }
        });
    }

    set content(value: HTMLElement) {
        this._content.replaceChildren(value);
    }

    open(): void {
        this.container.classList.add('modal_active');
        document.addEventListener('keydown', this.escHandler);
    }

    close(): void {
        this.container.classList.remove('modal_active');
        this._content.replaceChildren();
        document.removeEventListener('keydown', this.escHandler);
    }
}
