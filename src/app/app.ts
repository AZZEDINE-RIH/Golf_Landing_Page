import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { VideoSection } from './video-section/video-section';
import { Navbar } from './navbar/navbar';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Navbar,VideoSection],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('practiceTailwind');
}
