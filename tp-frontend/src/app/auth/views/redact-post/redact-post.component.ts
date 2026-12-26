import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ValidationErrors, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { DataService } from 'src/app/shared/services/data.service';
import { AuthService } from '../../service/auth.service';

@Component({
    selector: 'app-redact-post',
    templateUrl: './redact-post.component.html',
    styleUrls: ['./redact-post.component.scss'],
    imports: [FormsModule, ReactiveFormsModule]
})
export class RedactPostComponent implements OnInit {
  createPostForm: any;
  categories: any;
  provinces: any;
  errors: any[]=[];

  constructor(private dataService:DataService, private authService:AuthService, private toastr:ToastrService, private router:Router) { }


  ngOnInit(): void {

    this.createPostForm=new FormGroup({
      titleControl: new FormControl('',[Validators.required, Validators.maxLength(50)]),
      categoryControl: new FormControl('',[Validators.required]),
      provinceControl: new FormControl('',[Validators.required]),
      bodyControl: new FormControl('',[Validators.required]),
      file: new FormControl('', [Validators.required]),
      fileSource: new FormControl('', [Validators.required]),
    });

    this.dataService.getCategories().subscribe((response:any)=>{
      this.categories=response.data;
    })

    this.dataService.getProvinces().subscribe((response:any)=>{
      this.provinces=response.data;
    })

  }
  resetAddPost() {
    this.createPostForm.reset();
    this.createPostForm.controls['provinceControl'].setValue('')
    this.createPostForm.controls['categoryControl'].setValue('')
  }


  onFileChange(event:any) {

    if (event.target.files.length > 0) {
      if(event.target.files[0].size > 4097152){
      this.toastr.error('El archivo es muy grande' , '🥺' , {positionClass:'toast-bottom-right'});
      event.target.value = null;
      event.target.files[0] = "";
      this.createPostForm.patchValue({
        fileSource: ""
      })}
   else{
      const file = event.target.files[0];
      this.createPostForm.patchValue({
        fileSource: file
      })}
    }
  }

  getFormValidationErrors() {
    this.errors=[]
    Object.keys(this.createPostForm.controls).forEach(key => {
      const controlErrors: ValidationErrors = this.createPostForm.get(key).errors;
      if(controlErrors != null) {
          Object.keys(controlErrors).forEach(keyError => {
          this.errors.push(keyError);
        });}
      }
    );
  }

  onSubmit(){
    const formData = new FormData()
    formData.append('myImage',this.createPostForm.get('fileSource').value);
    formData.append('title',this.createPostForm.controls['titleControl'].value);
    formData.append('body',this.createPostForm.controls['bodyControl'].value );
    formData.append('userId',String(this.authService.getUserId() ?? ''));
    formData.append('categoryId',this.createPostForm.controls['categoryControl'].value );
    formData.append('provinceId',this.createPostForm.controls['provinceControl'].value );
    formData.append('requiresSubscription',"0");
    this.getFormValidationErrors()
    if (this.errors.length!==0){
      this.toastr.error('Falta completar campos o los ha insertado mal', '🥺',{positionClass:'toast-top-center'})
      this.createPostForm.markAllAsTouched();
    }else {
    this.dataService.addPost(formData).subscribe({
      next : (res:any)=>{
        this.toastr.success('Se ha añadido la noticia', 'Éxito',{positionClass:'toast-bottom-right'});
        this.router.navigate(['/PostAuthor', res.body.id])
      },
      error: (error: HttpErrorResponse) => {
      if (error.status==200){
        this.toastr.success('Se ha añadido la noticia', 'Éxito',{positionClass:'toast-bottom-right'});
      }else {
        this.toastr.error('Error al crear la noticia' , '🥺' , {positionClass:'toast-bottom-right'});
      }}
     });}
  }

}
