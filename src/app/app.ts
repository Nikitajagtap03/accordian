import { Component } from '@angular/core';
import { AccordianItem } from './components/accordian-item/accordian-item';

@Component({
  selector: 'app-root',
  imports: [AccordianItem],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  standalone: true,
})
export class App {
  data = [
    {
      title: 'Accordian Item 1',
      body: 'Lorem ipsum dolor, sit amet, consectetur adipisicing elit. Perferendis excepturi incidunt ipsum deleniti labore, tempore non nam doloribus blanditiis veritatis illo autem iure aliquid ullam rem tenetur deserunt velit culpa?',
    },
    {
      title: 'Accordian Item 2',
      body: 'Lorem ipsum dolor, sit amet, consectetur adipisicing elit. Perferendis excepturi incidunt ipsum deleniti labore, tempore non nam doloribus blanditiis veritatis illo autem iure aliquid ullam rem tenetur deserunt velit culpa?',
    },
    {
      title: 'Accordian Item 3',
      body: 'Lorem ipsum dolor, sit amet, consectetur adipisicing elit. Perferendis excepturi incidunt ipsum deleniti labore, tempore non nam doloribus blanditiis veritatis illo autem iure aliquid ullam rem tenetur deserunt velit culpa?',
    },
  ];
  isOpenIndex: number = 0;

  onHeaderClick(event: number) {
    if (this.isOpenIndex === event) {
      this.isOpenIndex = this.data.length;
    } else {
      this.isOpenIndex = event;
    }
  }
}
