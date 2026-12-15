import { Component, inject, } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { PrestationService } from '../../services/prestation-service';

@Component({
  selector: 'app-addprestation-form',
  imports: [FormsModule],
  templateUrl: './addprestation-form.html',
  styleUrl: './addprestation-form.css',
})

export class AddprestationForm {

  private activatedRoute = inject(ActivatedRoute);
  private prestationService = inject(PrestationService);

  prestations:any[]=[];
  prestation:any={};
  prestationID:any;


  ngOnInit(){
    //recuperer id dans la route actuelle
    this.prestationID = this.activatedRoute.snapshot.paramMap.get('id');
    console.log("prestation id: ", this.prestationID);


   //appel au service
    if (this.prestationID) {
      this.prestationService.getPrestationById(this.prestationID).subscribe({
        next: (res: any) => {
          console.log(res);
          this.prestation = res;
          //this.cdr.detectChanges();
          // detectChanges verifie la detection des changements
        },
        error: (err) => {
          console.log(err);
          alert("erreur de recuperartion prestation par son id")

        }
      })
    }
  }

  addOrEditPrestation(prestationForm:NgForm){
    //modifier le produit
    if (this.prestationID) {
      this.prestationService.updatePrestation(this.prestation).subscribe({
        next: (res:any) => {
          alert("Prestation modifiée avec succes!")
        },
        error: (err) =>{
          console.log(err);
          alert("Erreur modification prestation!");
        }
        })          

    } else {
       this.prestationService.addPrestation(prestationForm.value).subscribe({
        next: (res:any) => {
          alert("Prestation ajoutée avec succes!");
          prestationForm.resetForm();
        },
        error: (err) =>{
          console.log(err);
          alert("Erreur ajout prestation!");
          
        }
      })
    } 
  }
}

