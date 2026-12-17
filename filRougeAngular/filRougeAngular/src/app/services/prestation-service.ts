import { HttpClient } from '@angular/common/http';
import { inject, Injectable, } from '@angular/core';
import { Prestation } from '../interfaces/prestation';

@Injectable({
  providedIn: 'root',
})
export class PrestationService {
  //destination vers notre BE
  prestationURL:string = "http://localhost:3000/prestations";

  //livreur
  private httpClient = inject(HttpClient);


  //recuperation de la liste des prestations
  getAllPrestations(){
    return this.httpClient.get<Prestation[]>(this.prestationURL);
  }

  //ajouter une prestation
  //reponse: string, boolean, prestationObj + id auto generé
  addPrestation(prestationObj:Prestation){
    return this.httpClient.post(this.prestationURL, prestationObj);
  }

  //recuperer une prestation par son id
  //reponse: prestationObj || null
  getPrestationById(id:string){
   return this.httpClient.get(`${this.prestationURL}/${id}`);
  }

  //supprimer une prestation par son id
  //reponse sous forme string || boolean
  deletePrestation(id:string){
    return this.httpClient.delete(this.prestationURL + '/' + id);
  }

  //pour modifier une prestation
  //reponse sous forme string ou boolean ou prestationObj+id
  updatePrestation(prestationObj:Prestation){
    return this.httpClient.put(this.prestationURL + '/' + prestationObj.id, prestationObj);
  }
}
