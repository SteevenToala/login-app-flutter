import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

type CellValue = string | number | boolean | null | undefined;

export interface TableAction<T> {
  label: string;
  route: (row: T) => string | readonly (string | number)[];
}

export interface TableColumn<T> {
  header: string;
  key?: keyof T;
  value?: (row: T) => CellValue;
  actions?: TableAction<T>[];
}

@Component({
  selector: 'app-table',
  imports: [RouterLink],
  templateUrl: './table.html',
  styleUrl: './table.css',
})
export class Table<T extends object> {
  readonly columns = input<TableColumn<T>[]>([]);
  readonly data = input<T[]>([]);
  readonly emptyText = input('Sin registros disponibles');
  readonly trackBy = input<(row: T, index: number) => unknown>();

  rowTrack(row: T, index: number): unknown {
    const trackFn = this.trackBy();
    return trackFn ? trackFn(row, index) : index;
  }

  cellText(row: T, column: TableColumn<T>): string {
    const rawValue = column.value
      ? column.value(row)
      : column.key
        ? row[column.key]
        : null;

    if (rawValue === null || rawValue === undefined || rawValue === '') {
      return '—';
    }

    return String(rawValue);
  }
}
  
