import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ValidationErrors, ValidatorFn, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { faPencil } from '@fortawesome/free-solid-svg-icons';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from 'src/app/auth/service/auth.service';
import { Author } from 'src/app/models/author';
import { Post } from 'src/app/models/post';
import { RequestResponse } from 'src/app/models/Responses/requestResponse';
import { User } from 'src/app/models/user';
import { DataService } from 'src/app/shared/services/data.service';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { CardComponent } from '../card/card.component';

@Component({
    selector: 'app-user',
    templateUrl: './user.component.html',
    styleUrls: ['./user.component.scss'],
    imports: [RouterLink, FaIconComponent, CardComponent, FormsModule, ReactiveFormsModule]
})
export class UserComponent implements OnInit {
  faPencil=faPencil
  user: User = new User();
  idUser = 0;
  posts:Post[] = []
  passwordChangeForm:any
  constructor(private http: HttpClient,
    private route: ActivatedRoute,
    private dataService: DataService,
    public authService: AuthService,
    private toastr:ToastrService,
    private modalService: NgbModal) { }

  ngOnInit(): void {
    this.idUser = parseInt(this.route.snapshot.paramMap.get("id") ?? "0");
    this.dataService.getUserWithPosts(this.idUser).subscribe({
      next: (response: RequestResponse<Author>) => {
        if (response?.data) {
          this.user = response.data;
          this.posts = response.data.Posts ?? []
        } else {
          this.toastr.error('Fallo el cargar del usuario', '🥺',{positionClass:'toast-bottom-right'})
        }
      },
      error: () => {
        this.toastr.error('Fallo el cargar del usuario', '🥺',{positionClass:'toast-bottom-right'})
      }
    });
  }

  openPasswordChange(content: any) {
    this.passwordChangeForm = new FormGroup({
      oldPasswordControl:new FormControl('',{validators: [Validators.required,Validators.maxLength(50)]}),
      newPasswordControl:new FormControl('',[Validators.required,Validators.maxLength(50)]),
      newConfirmPasswordControl:new FormControl('',[Validators.required,Validators.maxLength(50)]),
    },{validators: [this.checkPasswords]})
    this.modalService.open(content, {ariaLabelledBy: 'changePasswordModal'})
  }

  onSubmitPassword(){
    const userId = this.authService.getUserId();
    if (userId == null){
      this.toastr.error('No se pudo cambiar la contraseña', '🥺',{positionClass:'toast-bottom-right'});
      return;
    }
    const request = {
      oldPassword : this.passwordChangeForm.controls.oldPasswordControl.value,
      newPassword : this.passwordChangeForm.controls.newPasswordControl.value,
      userId
    }
    this.passwordChangeForm.reset()
    this.dataService.editUserPassword(request).subscribe({
      next : ()=>{
      this.toastr.success('Se ha cambiado la contraseña', 'Éxito',{positionClass:'toast-bottom-right'})
    },
      error: (error: HttpErrorResponse) => {
        if (error.status==404){
          this.toastr.error('Contraseña erronea', '🥺',{positionClass:'toast-bottom-right'});
        }else{
          this.toastr.error('No se pudo cambiar la contraseña', '🥺',{positionClass:'toast-bottom-right'});
        }}
    });
  }

  checkPasswords: ValidatorFn = (group: AbstractControl):  ValidationErrors | null => {
    const pass = group.get('newPasswordControl')?.value;
    const confirmPass = group.get('newConfirmPasswordControl')?.value
    return pass === confirmPass ? null : { 'notSame': true }
  }

}
