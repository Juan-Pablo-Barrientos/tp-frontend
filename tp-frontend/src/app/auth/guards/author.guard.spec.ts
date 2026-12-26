import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

import { AuthorGuard } from './author.guard';

const toastrMock = { success: () => undefined, error: () => undefined, warning: () => undefined, info: () => undefined };

describe('AuthorGuard', () => {
  let guard: AuthorGuard;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting(), { provide: ToastrService, useValue: toastrMock }]
    });
    guard = TestBed.inject(AuthorGuard);
  });

  it('should be created', () => {
    expect(guard).toBeTruthy();
  });
});
