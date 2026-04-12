import { TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { of } from 'rxjs';
import { AppComponent } from './app.component';
import { AuthService } from './auth/service/auth.service';
import { DataService } from './shared/services/data.service';
import { LoaderService } from './shared/services/loader.service';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
    imports: [
        RouterTestingModule,
        AppComponent
    ],
    schemas: [NO_ERRORS_SCHEMA],
    providers: [
        {
            provide: DataService,
            useValue: {
                reloadMostClickedPosts: () => undefined,
                reloadtodayPoll: () => undefined,
                reloadTodayWeather: () => undefined,
            },
        },
        {
            provide: AuthService,
            useValue: {
                loggedUser: undefined,
                restoreLoggedUser: () => undefined,
            },
        },
        {
            provide: LoaderService,
            useValue: {
                setLoading: () => undefined,
                isLoading: of(false),
            },
        },
    ],
}).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it(`should have as title 'tp-frontend'`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('tp-frontend');
  });
});
