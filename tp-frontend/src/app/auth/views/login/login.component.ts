import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { faArrowRightToBracket } from '@fortawesome/free-solid-svg-icons';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '../../service/auth.service';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';

@Component({
    selector: 'app-login',
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.scss'],
    imports: [FormsModule, ReactiveFormsModule, FaIconComponent]
})
export class LoginComponent implements OnInit {

  faArrowRightToBracket = faArrowRightToBracket;
  loginForm: any;


  constructor(private router: Router,private authService: AuthService,private toastr:ToastrService ) { }

  ngOnInit(): void {
    if (this.authService.isLoggedIn()) { this.router.navigate(['/']); }
    this.loginForm = new FormGroup ({
    usernameControl:new FormControl('',[Validators.required]),
    passwordControl:new FormControl('',[Validators.required]),
    })
  }

  onSubmit(){

    this.authService.logout();

    const credencialesIncorrectas = () => this.toastr.error('Usuario y/o contraseña incorrectos.', 'Error 🥺' ,{positionClass:'toast-bottom-right'});

    this.authService.login(
      {
        username: this.loginForm.controls.usernameControl.value,
        password: this.loginForm.controls.passwordControl.value
      }
    )
    .subscribe(() => {
      if (this.authService.isLoggedIn()) {
        this.toastr.success('Sesión iniciada.','¡Éxito! 🥳',{positionClass:'toast-bottom-right'})
        this.router.navigate(['/']);
      }else{
        credencialesIncorrectas()}
      }, credencialesIncorrectas);
  }


}
