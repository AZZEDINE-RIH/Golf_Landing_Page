import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { VideoSection } from './video-section/video-section';
import { Navbar } from './navbar/navbar';
import { HeroSectionMain } from './hero-section-main/hero-section-main';
import { AboutSection } from './about-section/about-section';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Navbar,VideoSection,HeroSectionMain,AboutSection],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('practiceTailwind');
}
