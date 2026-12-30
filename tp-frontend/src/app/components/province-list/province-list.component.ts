import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { faTrash, faPencil, faEye } from '@fortawesome/free-solid-svg-icons';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import { Province } from 'src/app/models/province';
import { RequestResponse } from 'src/app/models/Responses/requestResponse';
import { DataService } from 'src/app/shared/services/data.service';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';

@Component({
    selector: 'app-province-list',
    templateUrl: './province-list.component.html',
    styleUrls: ['./province-list.component.scss'],
    imports: [FaIconComponent, FormsModule, ReactiveFormsModule]
})
export class ProvinceListComponent implements OnInit {
  faTrash = faTrash;
  faPencil = faPencil;
  faEye = faEye;
  closeResult = '';
  provinces: Province[] = [];
  editProvinceForm: any;
  createProvinceForm:any

  constructor(private modalService: NgbModal, private dataService: DataService, private router:Router, private toastr:ToastrService) {

  }


 ngOnInit(): void {

   this.refreshProvinceList();


   this.createProvinceForm=new FormGroup({
     nameControl: new FormControl('',[Validators.required, Validators.maxLength(50)]),
   });
 }

 onSubmit(){
   const request = {
     name : this.createProvinceForm.controls.nameControl.value,
   }
   this.dataService.addProvince(request).subscribe({
     next : (res:any)=>{
       this.toastr.success('Se ha creado la provincia', 'Éxito',{positionClass:'toast-bottom-right'})
       this.modalService.dismissAll();
       this.provinces.unshift(res.data);
     },
     error: (error: HttpErrorResponse) => {
     if (error.status==201){
       this.toastr.success('Se ha creado la provincia', 'Éxito',{positionClass:'toast-bottom-right'})
       this.modalService.dismissAll();
       this.refreshProvinceList();
     }else {
       this.toastr.error('Fallo el crear de la provincia', '🥺',{positionClass:'toast-bottom-right'})
     }}
    });
 }

 openCreate(content: any) {
   this.resetCreate();
   this.modalService.open(content, {ariaLabelledBy: 'modalCreate'});
 }

 resetCreate() {
   this.createProvinceForm.reset();
 }

 onSubmitEdit() {
   const request = {
     id : this.editProvinceForm.controls.idControl.value,
     name : this.editProvinceForm.controls.nameControl.value,
   }
   this.dataService.editProvinces(request,this.editProvinceForm.controls.idControl.value).subscribe({
     next : ()=>{
       this.toastr.success('Se ha editado la provincia', 'Éxito',{positionClass:'toast-bottom-right'})
       this.modalService.dismissAll();
       this.refreshProvinceList();
     },
     error: (error: HttpErrorResponse) => {
     if (error.status==200){
       this.toastr.success('Se ha editado la provincia', 'Éxito',{positionClass:'toast-bottom-right'})
       this.modalService.dismissAll();
       this.refreshProvinceList();
     }else {
       this.toastr.error('Error al editar la provincia', '🥺',{positionClass:'toast-bottom-right'})
     }}
    })
 }

openShow(content: any) {
   this.modalService.open(content, {ariaLabelledBy: 'modalShow'});
 }

openEdit(content: any, idProvince:number) {
   const province = this.provinces.find((province: { id: number; }) =>province.id===idProvince) ?? new Province();
   this.editProvinceForm = new FormGroup({
     idControl:new FormControl({value:province.id,disabled:true},[Validators.required,Validators.maxLength(50)]),
     nameControl:new FormControl(province.name,{validators: [Validators.required,Validators.maxLength(50)]}),
   })
   this.modalService.open(content, {ariaLabelledBy: 'modalEdit'});
 }

openDelete(content: any) {
   this.modalService.open(content, {ariaLabelledBy: 'modalDelete'});
 }

deleteProvince(idProvince: number){
   this.dataService.delProvinces(idProvince).subscribe({
     next : ()=>{
       this.toastr.success('Se ha borrado la provincia', 'Éxito',{positionClass:'toast-bottom-right'})
       this.modalService.dismissAll();
       this.refreshProvinceList();
     },
     error: (error: HttpErrorResponse) => {
     if (error.status==200){
       this.toastr.success('Se ha borrado la provincia', 'Éxito',{positionClass:'toast-bottom-right'})
       this.modalService.dismissAll();
       this.refreshProvinceList();
     }else {
      this.toastr.success('Se ha borrado la provincia', 'Éxito',{positionClass:'toast-bottom-right'})
      this.modalService.dismissAll();
      this.refreshProvinceList();
     }}
    })
 }

 searchProvince() {
   let td, i, txtValue;
   const searchProvince:any = document.getElementById("searchProvince");
   const filter:any = searchProvince.value.toUpperCase();
   const table:any = document.getElementById("provinceList");
   const tr:any = table.getElementsByTagName("tr");
   for (i = 0; i < tr.length; i++) {
     td = tr[i].getElementsByTagName("td")[0];
     if (td) {
       txtValue = td.textContent || td.innerText;
       if (txtValue.toUpperCase().indexOf(filter) > -1) {
         tr[i].style.display = "";
       } else {
         tr[i].style.display = "none";
       }
     }
   }
 }

 refreshProvinceList(){
   this.dataService.getProvinces().subscribe({
     next: (response:RequestResponse<Province[]>)=>{
       if (Array.isArray(response?.data)) this.provinces=response.data;
       else this.toastr.error('Fallo el cargar de la provincia', '🥺',{positionClass:'toast-bottom-right'})
     },
     error: () => {
       this.toastr.error('Fallo el cargar de la provincia', '🥺',{positionClass:'toast-bottom-right'})
     }
   })}
}

