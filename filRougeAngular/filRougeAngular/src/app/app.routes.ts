import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { About } from './components/about/about';
import { Contact } from './components/contact/contact';
import { Portfolio } from './components/portfolio/portfolio';
import { Admin } from './components/admin/admin';
import { AddprestationForm } from './components/addprestation-form/addprestation-form';
import { PrestationInfo } from './components/prestation-info/prestation-info';
import { ContactForm } from './components/contact-form/contact-form';
import { authGuardGuard } from './guards/auth-guard-guard';
import { InscriptionForm } from './components/inscription-form/inscription-form';
import { ConnexionForm } from './components/connexion-form/connexion-form';

export const routes: Routes = [
    {path: "", component: Home},
    {path: "about", component: About},
    {path: "contact", component: Contact},
    {path: "inscription-form", component: InscriptionForm},
    {path: "connexion-form", component: ConnexionForm},
    {path: "portfolio", component: Portfolio},
    {path: "admin", component: Admin, canActivate:[authGuardGuard]},
    {path: "addprestation-form", component: AddprestationForm, canActivate:[authGuardGuard]},
    // {path: "editProducts", component: AddprestationForm, canActivate:[authGuardGuard]},
    {path: "editUsers", component:Contact},
    {path: "prestationInfo/:id", component: PrestationInfo},
    {path: "editPrestations/:id", component: AddprestationForm, canActivate:[authGuardGuard]},
    {path: "contact-form", component: ContactForm}

];
