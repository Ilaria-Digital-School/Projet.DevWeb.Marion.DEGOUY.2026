import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-prestation-info',
  imports: [RouterLink],
  templateUrl: './prestation-info.html',
  styleUrl: './prestation-info.css',
})

export class PrestationInfo {

  private activatedRoute = inject(ActivatedRoute);
  prestationID:any;
  prestations:any[]=[];
  prestation:any={};

  ngOnInit(){
    //recuperation de l'id à partir de l'url/route actuelle
    this.prestationID = this.activatedRoute.snapshot.paramMap.get('id');
    console.log("prestationId : ",this.prestationID);

    //recuperation de la liste des prestations
    this.prestations = JSON.parse(localStorage.getItem('prestationsList') || '[]');
    console.log(this.prestations);
    
    this.prestation = this.prestations.find((p:any)=> p.id == this.prestationID);
    console.log(this.prestation); 
  }
}

