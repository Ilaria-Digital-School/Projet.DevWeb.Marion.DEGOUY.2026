import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-prestations-table',
  imports: [],
  templateUrl: './prestations-table.html',
  styleUrl: './prestations-table.css',
})
export class PrestationsTable {
  //constructor(private router: Router){}
  private router = inject(Router); //pour nouvelles version d'angular

//declarer un tableau ds ts
prestationsTab:any[]=[];

ngOnInit(){
  this.prestationsTab = JSON.parse(localStorage.getItem('prestationsList') || '[]');
  console.log(this.prestationsTab);
  
}


 display(id:any){
  this.router.navigate(["/prestationInfo", id]);

}

goToEdit(id:any){
  this.router.navigate(["/editPrestations", id]);
}
deleteproduct(id:any){
  console.log("prestation supprimée: ", id);
  
}
}
