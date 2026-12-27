import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ValidationErrors, ValidatorFn, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { User } from 'src/app/models/user';
import { DataService } from 'src/app/shared/services/data.service';

@Component({
    selector: 'app-register',
    templateUrl: './register.component.html',
    styleUrls: ['./register.component.scss'],
    imports: [FormsModule, ReactiveFormsModule]
})
export class RegisterComponent implements OnInit {
  signUpForm: any;
  usernameControl:any;
  errors: any[]=[];

  ngOnInit(): void {

    this.signUpForm = new FormGroup({
      usernameControl:new FormControl('',{validators: [Validators.required,Validators.maxLength(50)]}),
      nameControl:new FormControl('',[Validators.required,Validators.maxLength(50)]),
      surnameControl:new FormControl('',[Validators.required,Validators.maxLength(50)]),
      passwordControl:new FormControl('',[Validators.required,Validators.maxLength(50)]),
      passwordConfirmControl:new FormControl('',[Validators.maxLength(20),Validators.required]),
      emailControl:new FormControl('',[Validators.required,Validators.maxLength(50),Validators.email]),
      phoneControl:new FormControl('',[Validators.required,Validators.maxLength(50)]),
      subscribedControl:new FormControl(false,[]),
    },{validators: [this.checkPasswords]})
  }

  constructor(private dataService : DataService, private toastr:ToastrService, private router:Router) {
  }

  onSubmit() {
    const user = new User();
    user.name = this.signUpForm.controls.nameControl.value;
    user.surname = this.signUpForm.controls.surnameControl.value;
    user.username = this.signUpForm.controls.usernameControl.value;
    user.password = this.signUpForm.controls.passwordControl.value;
    user.email = this.signUpForm.controls.emailControl.value;
    user.role = "Client";
    user.phoneNumber = this.signUpForm.controls.phoneControl.value;
    user.subscribed = this.signUpForm.controls.subscribedControl.value;
    this.getFormValidationErrors()
    if (this.errors.length!==0){
      this.toastr.error('Falta completar campos o los ha insertado mal', '🥺',{positionClass:'toast-top-center'})
      this.signUpForm.markAllAsTouched();
    }else {
    this.dataService.addUser(user).subscribe(async (res:any) => {
    if (!res.error){
      this.toastr.success('El registro fue exitoso', 'Éxito',{positionClass:'toast-bottom-right'});
      this.router.navigate(['/login']);
    }else{
      this.toastr.error('Fallo el registro', '🥺',{positionClass:'toast-bottom-right'});
    }
  }, (error:any) => {
    if (error?.status === 409 || error?.error?.msg === 'User already exist'){
      this.toastr.error('El usuario ya existe', '🥺',{positionClass:'toast-bottom-right'});
    }else{
      this.toastr.error('Fallo el registro', '🥺',{positionClass:'toast-bottom-right'});
    }
  })};
  }

  reset() {
    this.signUpForm.reset();
  }

  checkPasswords: ValidatorFn = (group: AbstractControl):  ValidationErrors | null => {
    const pass = group.get('passwordControl')?.value;
    const confirmPass = group.get('passwordConfirmControl')?.value
    return pass === confirmPass ? null : { 'notSame': true }
  }

  getFormControl() {
    return this.signUpForm;
  }

  getUserNameControl() {
    return this.signUpForm.controls['usernameControl'];
  }

  getFormValidationErrors() {
    this.errors=[]
    Object.keys(this.signUpForm.controls).forEach(key => {
      const controlErrors: ValidationErrors = this.signUpForm.get(key).errors;
      if(controlErrors != null) {
          Object.keys(controlErrors).forEach(keyError => {
          this.errors.push(keyError);
        });}
      }
    );
    if (this.signUpForm.errors) {
      Object.keys(this.signUpForm.errors).forEach(keyError => {
        this.errors.push(keyError);
      });
    }
  }
}
