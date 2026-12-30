import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from 'src/app/auth/service/auth.service';
import { Post } from 'src/app/models/post';
import { DataService } from 'src/app/shared/services/data.service';
import { RequestResponse } from 'src/app/models/Responses/requestResponse';
import { ResponseWithMessage } from 'src/app/models/Responses/responseWithMessage';
import { faPencil, faTrash } from '@fortawesome/free-solid-svg-icons';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { FormsModule } from '@angular/forms';

interface PostComment {
  id: string;
  author: string;
  text: string;
  rating: number;
  date: string;
}
@Component({
    selector: 'app-post-details',
    templateUrl: './post-details.component.html',
    styleUrls: ['./post-details.component.scss'],
    imports: [CommonModule, RouterLink, FaIconComponent, FormsModule]
})
export class PostDetailsComponent implements OnInit, OnDestroy {
  faTrash=faTrash
  faPencil=faPencil
  postDetails: Post = new Post();
  idPost : string;
  routeSubscription: any;
  comments: PostComment[] = [];
  newCommentText = '';
  newCommentRating = 5;
  constructor(private dataService: DataService, private router:Router, private route: ActivatedRoute, public authService:AuthService, private toastr:ToastrService, private modalService:NgbModal) {
  this.idPost = this.route.snapshot.paramMap.get("id")!;
  }

  ngOnInit(): void {

    this.routeSubscription = this.route.params.subscribe(() => {
      this.idPost = this.route.snapshot.paramMap.get("id")!;
      const postId = parseInt(this.idPost);
      this.dataService.getPostsByIdWithAuthor(postId).subscribe({
        next: (response: RequestResponse<Post>) => {
          if (response?.data) {
            this.postDetails = response.data;
            // El GET ya no suma lecturas: se registra la vista explicitamente
            // (una por emision) y se refleja el click devuelto en pantalla.
            this.dataService.registerPostView?.(postId)?.subscribe({
              next: (viewResponse: any) => {
                const clicks = viewResponse?.data?.clicks ?? viewResponse?.clicks;
                if (typeof clicks === 'number' && this.postDetails?.id === postId) {
                  this.postDetails.clicks = clicks;
                }
              },
              error: () => {},
            });
          }
        },
        error: () => {},
      });
      this.loadComments();
      });
  }

  ngOnDestroy(): void {
    this.routeSubscription?.unsubscribe();
  }

  onClickDeleteButton(idPost:string){
    this.dataService.deletePost(idPost).subscribe({
      next: async (res:ResponseWithMessage<Post>) => {
        if (res && !res.error){
          this.toastr.success('La noticia fue borrada', 'Éxito',{positionClass:'toast-bottom-right'});
          this.router.navigate(['/']);
        }else{
          this.toastr.error('No se pudo borrar la noticia', '🥺',{positionClass:'toast-bottom-right'});
        }
      },
      error: () => {
        this.toastr.error('No se pudo borrar la noticia', '🥺',{positionClass:'toast-bottom-right'});
      },
    })
  }

openDelete(content: any) {
  this.modalService.open(content, {ariaLabelledBy: 'modalDelete'})
}

  averageRating(): number {
    if (!this.comments.length) { return 0; }
    return this.comments.reduce((acc, c) => acc + c.rating, 0) / this.comments.length;
  }

  // shortcut: backend sin endpoint de comentarios/reviews, se guarda local por post; migrar a API cuando exista POST /posts/:id/comments.
  private commentsKey(): string {
    return `post-comments-${this.idPost}`;
  }

  loadComments(): void {
    try {
      const parsed = JSON.parse(localStorage.getItem(this.commentsKey()) ?? '[]');
      this.comments = Array.isArray(parsed) ? parsed : [];
    } catch {
      this.comments = [];
    }
  }

  addComment(): void {
    const text = this.newCommentText.trim();
    if (!text) { return; }
    const rating = Math.min(5, Math.max(1, Number(this.newCommentRating) || 5));
    this.loadComments();
    this.comments = [{ id: `${Date.now()}`, author: this.authService.loggedUser?.username ?? 'Anónimo', text, rating, date: new Date().toISOString() }, ...this.comments];
    localStorage.setItem(this.commentsKey(), JSON.stringify(this.comments));
    this.newCommentText = '';
    this.newCommentRating = 5;
  }

  deleteComment(id: string): void {
    this.loadComments();
    const index = this.comments.findIndex((c) => c.id === id);
    if (index >= 0) this.comments.splice(index, 1);
    localStorage.setItem(this.commentsKey(), JSON.stringify(this.comments));
  }

}
