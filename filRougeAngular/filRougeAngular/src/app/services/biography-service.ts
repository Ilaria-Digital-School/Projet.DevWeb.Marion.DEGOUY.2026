import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Biography } from '../interfaces/biography';

@Injectable({
  providedIn: 'root',
})
export class BiographyService {
  //destination vers notre BE
  biographyURL:string = "http://localhost:3000/biographys";

  //livreur
  private httpClient = inject(HttpClient);


  //recuperation de la liste des paragraphes de la biography
  getAllBios(){
    return this.httpClient.get<Biography[]>(this.biographyURL);
  }

  //ajouter un paragraphe biography
  //reponse: string, boolean, biographyObj + id auto generé
  addBio(biographyObj:Biography){
    return this.httpClient.post(this.biographyURL, biographyObj);
  }

  //recuperer un paragraphe bio par son id
  //reponse: biographyObj || null
  getBioById(id:string){
   return this.httpClient.get(`${this.biographyURL}/${id}`);
  }

  //supprimer un para.bio par son id
  //reponse sous forme string || boolean
  deleteBio(id:string){
    return this.httpClient.delete(this.biographyURL + '/' + id);
  }

  //pour modifier un para.bio
  //reponse sous forme string ou boolean ou biographyObj+id
  updateBio(biographyObj:Biography){
    return this.httpClient.put(this.biographyURL + '/' + biographyObj.id, biographyObj);
  }
}
