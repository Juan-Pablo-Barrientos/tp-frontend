import { Component, OnInit } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { AuthService } from './auth/service/auth.service';
import { DataService } from './shared/services/data.service';
import { LoaderService } from './shared/services/loader.service';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { CurrenciesComponent } from './shared/components/currencies/currencies.component';
import { SidebarComponent } from './shared/components/sidebar/sidebar.component';
import { FooterComponent } from './shared/components/footer/footer.component';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  imports: [RouterOutlet, NavbarComponent, CurrenciesComponent, SidebarComponent, FooterComponent]
})
export class AppComponent implements OnInit {
  title = 'tp-frontend';

  constructor(public router: Router, private dataService: DataService, private authService: AuthService, private loadingService: LoaderService) { }

  ngOnInit(): void {
    this.dataService.reloadMostClickedPosts();
    this.dataService.reloadtodayPoll();
    this.dataService.reloadTodayWeather();
    if (this.authService.loggedUser === undefined) {
      this.authService.restoreLoggedUser();
    }
  }

  refreshMostClicked() {
    this.dataService.reloadMostClickedPosts();
    this.dataService.reloadtodayPoll();
    this.dataService.reloadTodayWeather();
  }
}
