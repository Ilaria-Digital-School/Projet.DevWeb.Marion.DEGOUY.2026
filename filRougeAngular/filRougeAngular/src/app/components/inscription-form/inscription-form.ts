import { Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../../services/user-service';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-inscription-form',
  imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './inscription-form.html',
  styleUrl: './inscription-form.css',
})
export class InscriptionForm {
   private formBuilder = inject(FormBuilder);
  private router = inject(Router);
  private userService = inject(UserService);
  inscriptionForm!:FormGroup;
  users:any[]=[];

  ngOnInit():void{
    this.inscriptionForm = this.formBuilder.group({
      userName : ['', [Validators.required, Validators.minLength(3)]],
      userFirstName: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      pwd : ['', [Validators.required, Validators.minLength(6), Validators.maxLength(10)]],
      confirmPwd : ['', Validators.required],
      newsletter: [false],
      cgv: [false]
    },
    {
      validators: this.passwordMatchValidator
    }
  );
  }

  // AbstractControl : Répresente un controle Angular, ici FormGroup
  passwordMatchValidator(inscriptionForm: AbstractControl){
    // Récupérer le mdp/confimre mdp
    const pwd =inscriptionForm.get('pwd')?.value;
    const confimrPwd = inscriptionForm.get('confirmPwd')?.value;

    // Vérifier s'ils sont identiques
    if (pwd !== confimrPwd){ return {passwordMismatch:true}};    

    // les 2 mdps sont identiques
    return null;
  }

  inscription(){
    console.log(this.inscriptionForm.value);
    
    const formValue = this.inscriptionForm.value;
    let informations = [];
    if(formValue.newsletter) informations.push('newsletter');
    if(formValue.cgv) informations.push('cgv');

    //creer objet final
    const userFinal={
      userName: formValue.userName,
      userFirstName: formValue.userFirstName,
      email: formValue.email,
      pwd: formValue.pwd,
      informations,
    }
    console.log(userFinal);
    
    //appel au service
    this.userService.addUser(userFinal).subscribe({
      next: (res:any) => {
        alert("Inscription reussie!");
        this.router.navigate(["/connexion-form"]);
      },
      error : (err) => {
        console.log(err);
        alert("Erreur inscription!")
        
      }
    })

  };
}
