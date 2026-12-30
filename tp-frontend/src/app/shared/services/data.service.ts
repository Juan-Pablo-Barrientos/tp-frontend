import { HttpClient, HttpParams, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Author } from 'src/app/models/author';
import { Category } from 'src/app/models/category';
import { Poll } from 'src/app/models/poll';
import { Post } from 'src/app/models/post';
import { Province } from 'src/app/models/province';
import { RequestResponse } from 'src/app/models/Responses/requestResponse';
import { ResponseExists } from 'src/app/models/Responses/responseExists';
import { ResponseWithMessage } from 'src/app/models/Responses/responseWithMessage';
import { User } from 'src/app/models/user';
import { UserVotes } from 'src/app/models/user_votes';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  private baseUrl = environment.apiUrl;
  posts: any = [];
  mostClickedPosts$: BehaviorSubject<any> = new BehaviorSubject<any>([]);
  todayWeather$: BehaviorSubject<any> = new BehaviorSubject<any>([]);
  todayPoll$:BehaviorSubject<any> = new BehaviorSubject<any>([])
  constructor(private http: HttpClient) { }

  reloadMostClickedPosts() {
    this.getMostClickedPosts().subscribe({
      next: (response: any) => {
        this.mostClickedPosts$.next(response);
      },
      error: () => {
        // ante error se conserva el ultimo valor del subject
      }
    });
  }

  reloadTodayWeather() {
    let lat:any;
    let lng:any;
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((position: any) => {
          if (position) {
            lat = position.coords.latitude;
            lng = position.coords.longitude;
            this.getCurrentWeather(lat, lng).subscribe({
              next: (response:any)=>{
                if (response?.data) this.todayWeather$.next(response.data)
              },
              error: () => {
                // ante error se conserva el ultimo valor del subject
              }
            })
          }
        },
          (error: any) => console.log(error));
      } else {
        alert("Geolocation is not supported by this browser.");
      }
  }

  reloadtodayPoll() {
    this.getTodayPoll().subscribe({
      next: (response: any) => {
        if (response){
        this.todayPoll$.next(response);
        }
      },
      error: () => {
        // ante error se conserva el ultimo valor del subject
      }
    });
  }

  getPosts(title: any, categoryId:any, provinceId:any): Observable<RequestResponse<Post[]>> {
    let params = new HttpParams().set('title',title);
    if (categoryId) {params = params.append('categoryId', categoryId)}
    if (provinceId) {params = params.append('provinceId',provinceId)}
    return this.http.get<RequestResponse<Post[]>>(this.baseUrl + 'posts', { params: params });
  }

  getUsers(): Observable<RequestResponse<Author[]>> {
    return this.http.get<RequestResponse<Author[]>>(this.baseUrl + 'users');
  }

  editUser(request: any, idUser: number): Observable<Response> {
    return this.http.put<Response>(this.baseUrl + 'users/' + idUser, request);
  }

  editCategory(request: Category, idCategory: number): Observable<RequestResponse<Category>> {
    return this.http.put<RequestResponse<Category>>(this.baseUrl + 'categories/' + idCategory, request);
  }

  editProvinces(request: any, idProvince: number): Observable<Response> {
    return this.http.put<Response>(this.baseUrl + 'provinces/' + idProvince, request);
  }

  editPoll(request: any, idPoll: number): Observable<Response> {
    return this.http.put<Response>(this.baseUrl + 'polls/' + idPoll, request);
  }

  delUser(idUser: number): Observable<Response> {
    return this.http.delete<Response>(this.baseUrl + 'users/' + idUser);
  }

  getMostClickedPosts(): Observable<Response> {
    return this.http.get<Response>(this.baseUrl + 'posts/mostClicked');
  }

  getWeatherApiKey(): Observable<Response> {
    return this.http.get<Response>(this.baseUrl + 'weather');
  }

  getCurrentWeather(lat:any, lng:any): Observable<ArrayBuffer> {
    let params = new HttpParams().set('lat',lat);
    params = params.append('lng', lng)
    return this.http.get<ArrayBuffer>(this.baseUrl + 'weather/currentWeather', { params: params });
  }

  getForecast(lat:any, lng:any): Observable<ArrayBuffer> {
    let params = new HttpParams().set('lat',lat);
    params = params.append('lng', lng)
    return this.http.get<ArrayBuffer>(this.baseUrl + 'weather/forecast', { params: params });
  }

  getProvinces(): Observable<RequestResponse<Province[]>> {
    return this.http.get<RequestResponse<Province[]>>(this.baseUrl + 'provinces');
  }

  getPolls(): Observable<RequestResponse<Poll[]>> {
    return this.http.get<RequestResponse<Poll[]>>(this.baseUrl + 'polls');
  }

  getCategories(): Observable<RequestResponse<Category[]>> {
    return this.http.get<RequestResponse<Category[]>>(this.baseUrl + 'categories');
  }

  deletePost(id: string): Observable<ResponseWithMessage<Post>> {
    return this.http.delete<ResponseWithMessage<Post>>(this.baseUrl + 'posts/' + id);
  }

  delProvinces(id: number): Observable<ResponseWithMessage<Province>> {
    return this.http.delete<ResponseWithMessage<Province>>(this.baseUrl + 'provinces/' + id);
  }

  delPoll(id: number): Observable<ResponseWithMessage<Poll>> {
    return this.http.delete<ResponseWithMessage<Poll>>(this.baseUrl + 'polls/' + id);
  }

  delCategory(id: number): Observable<ResponseWithMessage<Category>> {
    return this.http.delete<ResponseWithMessage<Category>>(this.baseUrl + 'categories/' + id);
  }

  userExists(request: User): Observable<ResponseExists<User>> {
    return this.http.get<ResponseExists<User>>(this.baseUrl + 'users/' + request.username + '/exists')
  }

  getMoneyExchange(): Observable<Response> {
    return this.http.get<Response>('https://api.bluelytics.com.ar/v2/latest')
  }

  emailExists(request: User): Observable<ResponseExists<User>> {
    return this.http.get<ResponseExists<User>>(this.baseUrl + 'users/' + request.email + '/existemail')
  }

  addUser(request: User): Observable<ArrayBuffer> {
    return this.http.post<ArrayBuffer>(this.baseUrl + 'users', request);
  }

  addPoll(request: Poll): Observable<ArrayBuffer> {
    return this.http.post<ArrayBuffer>(this.baseUrl + 'polls', request);
  }

  addProvince(request: any): Observable<ArrayBuffer> {
    return this.http.post<ArrayBuffer>(this.baseUrl + 'provinces', request);
  }

  addCategory(request: Category): Observable<ArrayBuffer> {
    return this.http.post<ArrayBuffer>(this.baseUrl + 'categories', request);
  }

  getPostsByIdWithAuthor(idPost: number): Observable<RequestResponse<Post>> {
    return this.http.get<RequestResponse<Post>>(this.baseUrl + 'posts/' + idPost + '/autor');
  }

  addPost(request: any): Observable<HttpResponse<ArrayBuffer>> {
    return this.http.post<ArrayBuffer>(this.baseUrl + 'posts/', request, { observe: 'response' });
  }

  getUserWithPosts(idUser: number): Observable<RequestResponse<Author>> {
    return this.http.get<RequestResponse<Author>>(this.baseUrl + "users/" + idUser + "/posts");
  }

  editUserPassword(request: any): Observable<ArrayBuffer> {
    return this.http.put<ArrayBuffer>(this.baseUrl + 'users/password/change', request);
  }

  editPost(request: any,idPost:any): Observable<HttpResponse<ArrayBuffer>> {
    return this.http.put<ArrayBuffer>(this.baseUrl + 'posts/'+idPost, request,{ observe: 'response' });
  }

  getTodayPoll(): Observable<RequestResponse<Poll>> {
    return this.http.get<RequestResponse<Poll>>(this.baseUrl + "polls/today/poll");
  }

  votePoll(request: any): Observable<HttpResponse<ArrayBuffer>> {
    return this.http.post<ArrayBuffer>(this.baseUrl + 'user_votes', request,{ observe: 'response' });
  }

  getLoggedUserVote(request:any): Observable<RequestResponse<UserVotes>> {
    return this.http.post<RequestResponse<UserVotes>>(this.baseUrl + "user_votes/getOne", request);
  }

}
