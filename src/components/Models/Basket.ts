import { IProduct } from '../../types';
import { IEvents } from '../base/Events';

export class Basket {
    private items: IProduct[] = [];

    constructor(protected events: IEvents) {}

    getItems(): IProduct[] {
        return this.items;
    }

    addItem(item: IProduct): void {
        if (item.price !== null && !this.hasItem(item.id)) {
            this.items.push(item);
            this.events.emit('basket:changed');
        }
    }

    removeItem(item: IProduct): void {
        const before = this.items.length;
        this.items = this.items.filter(i => i.id !== item.id);

        if (this.items.length !== before) {
            this.events.emit('basket:changed');
        }
    }

    clear(): void {
        if (this.items.length > 0) {
            this.items = [];
            this.events.emit('basket:changed');
        }
    }

    getTotal(): number {
        return this.items.reduce((acc, item) => acc + (item.price || 0), 0);
    }

    getCount(): number {
        return this.items.length;
    }

    hasItem(id: string): boolean {
        return this.items.some(item => item.id === id);
    }
}
