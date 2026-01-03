import { Component, EventEmitter, Input, input, Output } from '@angular/core';

@Component({
  selector: 'app-accordian-item',
  imports: [],
  templateUrl: './accordian-item.html',
  styleUrl: './accordian-item.scss',
  standalone: true,
})
export class AccordianItem {
  @Input() title!: string;
  @Input() body!: string;
  @Input() index!: number;
  @Input() isOpen!: boolean;

  @Output() headerClick = new EventEmitter();

  onHeaderClick() {
    this.headerClick.emit(this.index);
  }
}
