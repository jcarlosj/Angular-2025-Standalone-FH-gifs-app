import { Component, input } from '@angular/core';
import { ListItem } from "./list-item/list-item";

@Component({
  selector: 'gif-list',
  imports: [ListItem],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List {
  gifList = input.required<string[]>();
}
