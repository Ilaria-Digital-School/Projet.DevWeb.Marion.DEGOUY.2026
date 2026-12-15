import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PrestationService } from '../../services/prestation-service';

@Component({
  selector: 'app-prestation-info',
  imports: [RouterLink],
  templateUrl: './prestation-info.html',
  styleUrl: './prestation-info.css',
})

export class PrestationInfo {

  private activatedRoute = inject(ActivatedRoute);
  private prestationService = inject(PrestationService);

  prestationID:any;
  prestations:any[]=[];
  prestation:any={};

  ngOnInit(){
    //recuperation de l'id à partir de l'url/route actuelle
    this.prestationID = this.activatedRoute.snapshot.paramMap.get('id');
    console.log("prestationId : ",this.prestationID);


    this.prestationService.getPrestationById(this.prestationID).subscribe({
       next: (res:any) => {
          this.prestation = res;
        },
        error: (err) =>{
          console.log(err);
          alert("Erreur recuperation prestation!");
          
        }
    })


  }
}

