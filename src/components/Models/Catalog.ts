import { IProduct } from '../../types';
import { IEvents } from '../base/Events';

export class Catalog {
    private items: IProduct[] = [];
    private selected: IProduct | null = null;

    constructor(protected events: IEvents) {}

    setItems(items: IProduct[]): void {
        this.items = items;
        this.events.emit('catalog:changed');
    }

    getItems(): IProduct[] {
        return this.items;
    }

    getItem(id: string): IProduct | undefined {
        return this.items.find(item => item.id === id);
    }

    setSelected(item: IProduct): void {
        this.selected = item;
        this.events.emit('catalog:selected-changed');
    }

    getSelected(): IProduct | null {
        return this.selected;
    }
}
