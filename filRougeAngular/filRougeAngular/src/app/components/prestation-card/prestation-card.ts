import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CurrencyPipe, TitleCasePipe } from '@angular/common';
import { EventEmitter, inject, Input, Output } from '@angular/core';

@Component({
  selector: 'app-prestation-card',
  imports: [TitleCasePipe, CurrencyPipe],
  templateUrl: './prestation-card.html',
  styleUrl: './prestation-card.css',
})
export class PrestationCard {
  private router = inject(Router);
  //recuperer les parametres
  @Input() obj:any;

  //envoyer un evenement
  @Output() deleteProd = new EventEmitter;

  delete(id:any){
    this.deleteProd.emit(id);

  }

  display(id:any){
    this.router.navigate(["/prestationInfo", id])
  }


}




