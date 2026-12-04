import { Component } from '@angular/core';
import { PrestationCard } from '../prestation-card/prestation-card';

@Component({
  selector: 'app-prestations',
  imports: [PrestationCard],
  templateUrl: './prestations.html',
  styleUrl: './prestations.css',
})
export class Prestations {

  prestations:any[]=[];
  actualDate :Date = new Date();

  //s'execute une seule fois lors de l'ouverture composant
  ngOnInit(){
    this.prestations = JSON.parse(localStorage.getItem('prestationsList') || '[]');
    console.log(this.prestations);
    
  }

  onDeletePrestation(id:any){
    console.log("hello from prestations.ts", id);

    //pour supprimer la prestation
    //filter(): méthode js permet de parcourir un tableau et de créer un nouveau tableau contenant uniquement les elements qui respact une condition
    let prestationsList =  this.prestations.filter((prestation:any)=> prestation.id !== id);

    //mettre a jour le LS
    localStorage.setItem('prestationsList', JSON.stringify(prestationsList));

    //mettre a jour la liste affichee ds le composant
    this.prestations = prestationsList;
  }

}
