import { Routes } from '@angular/router';
import { LoginComponent } from './auth/views/login/login.component';
import { RedactPostComponent } from './auth/views/redact-post/redact-post.component';
import { HomeComponent } from './components/home/home.component';
import { PostDetailsComponent } from './components/post-details/post-details.component';
import { RegisterComponent } from './components/register/register.component';
import { AuthGuard } from './auth/guards/auth.guard';
import { AuthorGuard } from './auth/guards/author.guard';
import { EditUserGuard } from './auth/guards/edit-user.guard';
import { UserListComponent } from './components/user-list/user-list.component';
import { ProvinceListComponent } from './components/province-list/province-list.component';
import { CategoryListComponent } from './components/category-list/category-list.component';
import { UserComponent } from './components/user/user.component';
import { PollListComponent } from './components/poll-list/poll-list.component';
import { EditPostComponent } from './auth/views/edit-post/edit-post.component';
import { EditUserComponent } from './auth/views/edit-user/edit-user.component';
import { WeatherComponent } from './components/weather/weather.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    title: 'Fake News'
  },
  {
    path: 'Home/:titulo',
    component: HomeComponent,
    title: 'Fake News'
  },
  {
    path: 'userList',
    component: UserListComponent,
    canActivate: [AuthGuard],
    canMatch: [AuthGuard],
    title: 'Listado de usuarios'
  },
  {
    path: 'provinceList',
    component: ProvinceListComponent,
    canActivate: [AuthGuard],
    canMatch: [AuthGuard],
    title: 'Listado de provincias'
  },
  {
    path: 'categoryList',
    component: CategoryListComponent,
    canActivate: [AuthGuard],
    canMatch: [AuthGuard],
    title: 'Listado de categorias'
  },
  {
    path: 'pollList',
    component: PollListComponent,
    canActivate: [AuthGuard],
    canMatch: [AuthGuard],
    title: 'Listado de encuestas'
  },
  {
    path: 'register',
    component: RegisterComponent,
    title: 'Registro'
  },
  {
    path: 'login',
    component: LoginComponent,
    title: 'Iniciar sesion'
  },
  {
    path: 'PostAuthor/:id',
    component: PostDetailsComponent,
    title: 'Fake News'
  },
  {
    path: 'redactPost',
    component: RedactPostComponent,
    canActivate: [AuthorGuard],
    canMatch: [AuthorGuard],
    title: 'Redactar noticia'
  },
  {
    path: 'editPost/:id',
    component: EditPostComponent,
    canActivate: [AuthorGuard],
    canMatch: [AuthorGuard],
    title: 'Editar noticia'
  },
  {
    path: 'user/:id',
    component: UserComponent,
    title: 'Fake News'
  },
  {
    path: 'editUser/:id',
    component: EditUserComponent,
    canActivate: [EditUserGuard],
    canMatch: [EditUserGuard],
    title: 'Fake News'
  },
  {
    path: 'weatherForecast',
    component: WeatherComponent,
    title: 'El clima'
  },
  {
    path: '**',
    redirectTo: '',
    title: 'Fake News'
  },
];