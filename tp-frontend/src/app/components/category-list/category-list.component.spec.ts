import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

import { CategoryListComponent } from './category-list.component';

const toastrMock = { success: () => {}, error: () => {}, warning: () => {}, info: () => {} };

describe('CategoryListComponent', () => {
  let component: CategoryListComponent;
  let fixture: ComponentFixture<CategoryListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
    imports: [CategoryListComponent],
    providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting(), { provide: ToastrService, useValue: toastrMock }]
})
    .compileComponents();

    fixture = TestBed.createComponent(CategoryListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
