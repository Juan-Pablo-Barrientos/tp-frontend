import { Component, Injectable, OnInit } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { faHouse, faPencil } from '@fortawesome/free-solid-svg-icons';
import { AuthService } from 'src/app/auth/service/auth.service';
import { Poll } from 'src/app/models/poll';
import { DataService } from '../../services/data.service';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { NgStyle, SlicePipe, DecimalPipe } from '@angular/common';
@Injectable({ providedIn: 'root' })
@Component({
    selector: 'app-sidebar',
    templateUrl: './sidebar.component.html',
    styleUrls: ['./sidebar.component.scss'],
    imports: [RouterLink, RouterLinkActive, FaIconComponent, FormsModule, ReactiveFormsModule, NgStyle, SlicePipe, DecimalPipe]
})
export class SidebarComponent implements OnInit {
  mostClickedPosts : any[] = [];
  todayPoll:Poll= new Poll()
  pollRadioForm:any
  faPencil=faPencil
  faHouse=faHouse
  weatherData:any;
  lat:any;
  lng:any;

  constructor(public authService:AuthService, private dataService:DataService, public router:Router) { }

  ngOnInit(): void {
    this.dataService.todayWeather$.subscribe((response) => {
      if (response) {
        this.weatherData = response;
      }
    })
    this.pollRadioForm = new FormGroup({
      poll_values: new FormControl('')
    })
    this.dataService.todayPoll$.subscribe((response)=>{
      if(response.data){
      this.todayPoll=response.data
      if(!this.authService.loggedUser){
        this.pollRadioForm.controls.poll_values.setValue('')
      }
      if (this.authService.loggedUser && this.pollRadioForm.controls.poll_values.value===''){
        let request:any={
          userId: this.authService.loggedUser.id,
          pollId: response.data.id
        }
        this.pollRadioForm.controls.poll_values.setValue('')
        this.dataService.getLoggedUserVote(request).subscribe((response)=>{
          this.pollRadioForm.controls.poll_values.setValue(response.data.pollValueId)
        })}
    }
    })

    this.dataService.mostClickedPosts$.subscribe((response) => {
      if (response.data) {
        this.mostClickedPosts = response.data.slice(0,5);
      }
    });
  }

  votePoll(){
    let voteRequest = {
      pollId:this.todayPoll.id,
      pollValueId:this.pollRadioForm.controls.poll_values.value,
      userId:this.authService.loggedUser.id
    }
    this.dataService.votePoll(voteRequest).subscribe(()=>{
      this.dataService.getTodayPoll().subscribe((response)=>{
        this.todayPoll=response.data
          let request:any={
          userId: this.authService.loggedUser.id,
          pollId: response.data.id
          }
          this.dataService.getLoggedUserVote(request).subscribe((response)=>{
            this.pollRadioForm.controls.poll_values.setValue(response.data.pollValueId)
          })
      })})
  }


 }


