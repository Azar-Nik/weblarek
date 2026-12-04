import { Card } from './Card';
import { IEvents } from '../base/Events';

export class CatalogCard extends Card {
    constructor(container: HTMLElement, events: IEvents) {
        super(container, events);

        this.container.addEventListener('click', () => {
            const id = this.container.dataset.id;
            if (id) {
                this.events.emit('product:select', { id });
            }
        });
    }
}
