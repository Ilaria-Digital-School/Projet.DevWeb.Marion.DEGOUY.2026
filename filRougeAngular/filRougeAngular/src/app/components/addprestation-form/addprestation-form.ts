import { Component, inject, } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-addprestation-form',
  imports: [FormsModule],
  templateUrl: './addprestation-form.html',
  styleUrl: './addprestation-form.css',
})

export class AddprestationForm {

  private activatedRoute = inject(ActivatedRoute);
  prestations:any[]=[];
  prestation:any={};
  prestationID:any;


  ngOnInit(){
    //recuperer id dans la route actuelle
    this.prestationID = this.activatedRoute.snapshot.paramMap.get('id');
    console.log("prestation id: ", this.prestationID);

    //recuperer les infos du produit a partir de son id
    this.prestations = JSON.parse(localStorage.getItem('prestationsList') || '[]');
    if (this.prestationID) {
      this.prestation = this.prestations.find((p:any) => p.id == this.prestationID);
      
    }
    
  }

  addOrEditPrestation(prestationForm:NgForm){
    //modifier le produit
    if (this.prestationID) {
      let positionPrestation = this.prestations.findIndex((p:any) => p.id == this.prestationID);
      console.log(this.prestations[positionPrestation]);
      this.prestations[positionPrestation] = this.prestation;

    } else {
       //ajouter le nouveau produit
    this.prestation.id = Date.now();
    //this.prestations= JSON.parse(localStorage.getItem("prestationsList") || "[]");
    this.prestations.push({...this.prestation});
    localStorage.setItem("prestationsList", JSON.stringify(this.prestations));
    alert("Prestation ajoutée!");
    prestationForm.resetForm();
    }

    
    
  }
}


