import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { PrestationService } from '../../services/prestation-service';

@Component({
  selector: 'app-prestations-table',
  imports: [],
  templateUrl: './prestations-table.html',
  styleUrl: './prestations-table.css',
})
export class PrestationsTable {
  //constructor(private router: Router){}
  private router = inject(Router); //pour nouvelles version d'angular
  private prestationService = inject(PrestationService);

//declarer un tableau ds ts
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
  this.router.navigate(["/prestationInfo", id]);

}

goToEdit(id:any){
  this.router.navigate(["/editPrestations", id]);
}

  deleteprestation(id: string) {
    this.prestationService.deletePrestation(id).subscribe({
      next: (res: any) => {
        //pour mettre a jours le tableau après suppression: loadProducts()
        this.loadPrestations();
        alert("Prestation supprimée avec succès!")
      },
      error: (err) => {
        console.log(err);
        alert("Erreur lors de la suppression de la prestation!")
    }
  })
}

}
