import storageService from "./storage.service";
import { generateId, now } from "../utils/helpers";
import type { BaseEntity } from "../types/common";

export abstract class BaseStorageRepository<T extends BaseEntity> {
  private readonly storageKey: string;

  constructor(storageKey: string) {
    this.storageKey = storageKey;
  }

  protected getItems(): T[] {
    return storageService.get<T[]>(this.storageKey) ?? [];
  }

  protected saveItems(items: T[]): void {
    storageService.set(this.storageKey, items);
  }

  public getAll(): T[] {
    return this.getItems();
  }

  public getById(id: string): T | undefined {
    return this.getItems().find((item) => item.id === id);
  }

  public exists(id: string): boolean {
    return this.getItems().some((item) => item.id === id);
  }

  public create(data: Omit<T, keyof BaseEntity>): T {
    const item: T = {
      ...data,
      id: generateId(),
      createdAt: now(),
      updatedAt: now(),
    } as T;

    const items = this.getItems();

    items.push(item);

    this.saveItems(items);

    return item;
  }

  public update(id: string, updates: Partial<Omit<T, keyof BaseEntity>>): T {
    const items = this.getItems();

    const index = items.findIndex((item) => item.id === id);

    if (index === -1) {
      throw new Error(`Item ${id} not found.`);
    }

    items[index] = {
      ...items[index],
      ...updates,
      updatedAt: now(),
    };

    this.saveItems(items);

    return items[index];
  }

  public delete(id: string): void {
    const items = this.getItems().filter((item) => item.id !== id);

    this.saveItems(items);
  }
}
