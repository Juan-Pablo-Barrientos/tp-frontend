import { Component, OnDestroy, OnInit } from '@angular/core';
import { DataService } from 'src/app/shared/services/data.service';
import { ActivatedRoute } from '@angular/router';
import { RequestResponse } from 'src/app/models/Responses/requestResponse';
import { Post } from 'src/app/models/post';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgbAccordionDirective, NgbAccordionItem, NgbAccordionHeader, NgbAccordionToggle, NgbAccordionButton, NgbAccordionCollapse, NgbAccordionBody } from '@ng-bootstrap/ng-bootstrap/accordion';
import { NgbCollapse } from '@ng-bootstrap/ng-bootstrap/collapse';
import { ToastrService } from 'ngx-toastr';
import { CardComponent } from '../card/card.component';

@Component({
    selector: 'app-home',
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.scss'],
    imports: [NgbAccordionDirective, NgbAccordionItem, NgbAccordionHeader, NgbAccordionToggle, NgbAccordionButton, NgbCollapse, NgbAccordionCollapse, NgbAccordionBody, FormsModule, ReactiveFormsModule, CardComponent]
})
export class HomeComponent implements OnInit, OnDestroy {
  posts: Post[] = [];
  queryParamsSubscription: any;
  id_category: any;
  filterForm: any;
  id_province: any;
  categories: any;
  provinces: any;
  constructor(public dataService: DataService, private route: ActivatedRoute, private toastr: ToastrService) { }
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
      this.titleSearch = params["searchbar"] ?? "";
      this.loadPosts(this.titleSearch, null, null);
    })
  }

  ngOnDestroy(): void {
    this.queryParamsSubscription?.unsubscribe();
  }

  private loadPosts(title: any, categoryId: any, provinceId: any) {
    this.dataService.getPosts(title, categoryId, provinceId).subscribe({
      next: (response: RequestResponse<Post[]>) => {
        if (Array.isArray(response?.data)) this.dataService.posts = response.data;
      },
      error: () => {
        this.toastr?.error('Error al cargar las noticias', '🥺',{positionClass:'toast-bottom-right'})
      }
    });
  }

  cleanFilter(){
    this.id_category=null
    this.id_province=null
    this.filterForm.reset()
    this.filterForm.controls.province.setValue('')
    this.loadPosts(this.titleSearch ??= "",null,null);
  }

  filter(){
      this.dataService.posts=[]
      this.loadPosts('', this.filterForm.controls.category.value, this.filterForm.controls.province.value );}

}
