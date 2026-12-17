import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CurrencyPipe, TitleCasePipe } from '@angular/common';
import { inject } from '@angular/core';
// import { EventEmitter, inject, Input, Output } from '@angular/core';
import { PrestationService } from '../../services/prestation-service';


@Component({
  selector: 'app-prestation-card',
  imports: [TitleCasePipe, CurrencyPipe],
  templateUrl: './prestation-card.html',
  styleUrl: './prestation-card.css',
})
export class PrestationCard {
  private router = inject(Router);
  private prestationService = inject(PrestationService);

  prestationsTab:any[]=[];

ngOnInit(){
  this.loadPrestations();
  
}

loadPrestations(){
  this.prestationService.getAllPrestations().subscribe({
    next: (res:any) =>{
      console.log(res);
      
      this.prestationsTab = res;
    },
    error: (err) => {
      console.log(err);
      alert("Erreur de recuperation de la liste des prestations");
      
    }
  })
}


 display(id:any){
  this.router.navigate(["/prestationInfo", id])

}

goToEdit(id:any){
  this.router.navigate(["/editPrestations", id])
}


}

//Avec @input et @output
 //recuperer les parametres
  //@Input() obj:any;

  //envoyer un evenement
  //@Output() deleteProd = new EventEmitter;

//   delete(id:any){
//     this.deleteProd.emit(id);

//   }

//   display(id:any){
//     this.router.navigate(["/prestationInfo", id])
//   }


// }




