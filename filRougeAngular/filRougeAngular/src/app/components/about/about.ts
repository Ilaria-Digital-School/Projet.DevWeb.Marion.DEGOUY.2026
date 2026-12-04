import { Component } from '@angular/core';
import { BannerAbout } from '../banner-about/banner-about';
import { ContactForm } from '../contact-form/contact-form';
import { MovingText } from '../moving-text/moving-text';
import { ScrollTopButton } from '../scroll-top-button/scroll-top-button';
import { Biography } from '../biography/biography';
import { BioPresentation } from '../bio-presentation/bio-presentation';
import { Success } from '../success/success';

@Component({
  selector: 'app-about',
  imports: [BannerAbout, Success, BioPresentation, Biography ,ContactForm, MovingText, ScrollTopButton],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {

}
