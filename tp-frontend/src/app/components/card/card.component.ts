import { Component, Input } from '@angular/core';
import { Post } from 'src/app/models/post';
import { RouterLink } from '@angular/router';



@Component({
    selector: 'app-card',
    templateUrl: './card.component.html',
    styleUrls: ['./card.component.scss'],
    imports: [RouterLink]
})
export class CardComponent {
  @Input() post: Post = new Post();
}
