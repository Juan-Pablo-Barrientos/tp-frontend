import { Component, OnDestroy, OnInit } from '@angular/core';
import { DataService } from 'src/app/shared/services/data.service';
import { ActivatedRoute } from '@angular/router';
import { RequestResponse } from 'src/app/models/Responses/requestResponse';
import { Post } from 'src/app/models/post';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgbAccordionDirective, NgbAccordionItem, NgbAccordionHeader, NgbAccordionToggle, NgbAccordionButton, NgbAccordionCollapse, NgbAccordionBody } from '@ng-bootstrap/ng-bootstrap/accordion';
import { NgbCollapse } from '@ng-bootstrap/ng-bootstrap/collapse';
import { CardComponent } from '../card/card.component';

@Component({
    selector: 'app-home',
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.scss'],
    imports: [NgbAccordionDirective, NgbAccordionItem, NgbAccordionHeader, NgbAccordionToggle, NgbAccordionButton, NgbCollapse, NgbAccordionCollapse, NgbAccordionBody, FormsModule, ReactiveFormsModule, CardComponent]
})
export class HomeComponent implements OnInit, OnDestroy {
  queryParamsSubscription: any;
  posts: Post[] = [];
  id_category: any;
  filterForm: any;
  id_province: any;
  categories: any;
  provinces: any;
  constructor(public dataService: DataService, private route: ActivatedRoute) { }
  titleSearch: any = "";

  ngOnInit(): void {

    this.filterForm = new FormGroup({
      category: new FormControl(''),
      province:new FormControl('')
    })

   this.dataService.getCategories().subscribe((response:any)=>{
    this.categories=response.data;
   })

   this.dataService.getProvinces().subscribe((response:any)=>{
    this.provinces=response.data;
   })

    this.queryParamsSubscription = this.route.queryParams.subscribe(params => {
      this.titleSearch = this.route.snapshot?.paramMap?.get("titulo") ?? params["searchbar"] ?? "";
      this.dataService.getPosts(this.titleSearch, this.filterForm?.controls.category.value, this.filterForm?.controls.province.value).subscribe({
        next: (response: RequestResponse<Post[]>) => {
          if (response?.data != null) this.dataService.posts = response.data;
        },
        error: () => {}
      });
    })
  }

  ngOnDestroy(): void {
    this.queryParamsSubscription?.unsubscribe();
  }

  cleanFilter(){
    this.id_category=null
    this.id_province=null
    this.filterForm.reset()
    this.filterForm.controls.province.setValue('')
    this.dataService.getPosts(this.titleSearch ??= "",null,null).subscribe({
      next: (response: any) => {
        if (response?.data != null) this.dataService.posts = response.data;
      },
      error: () => {}
    });
  }

  filter(){
      this.dataService.posts=[]
      this.dataService.getPosts(this.titleSearch ?? '', this.filterForm.controls.category.value, this.filterForm.controls.province.value ).subscribe({
        next: (response: any) => {
          if (response?.data != null) this.dataService.posts = response.data;
        },
        error: () => {}
      });}

}
