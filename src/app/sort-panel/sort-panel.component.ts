import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-sort-panel',
  templateUrl: './sort-panel.component.html',
  styleUrls: ['./sort-panel.component.scss'],
})
export class SortPanelComponent {
  @Input() open: boolean = false;
  public currentSort: 'a-z' | 'z-a' | 'none' = 'a-z';

  @Output() selectSort = new EventEmitter<'a-z' | 'z-a' | 'none'>();
  @Output() close = new EventEmitter<void>();

  pick(order: 'a-z' | 'z-a') {
    this.currentSort = order;
  }

  applyAndClose() {
    this.selectSort.emit(this.currentSort);
    this.close.emit();
  }
}
