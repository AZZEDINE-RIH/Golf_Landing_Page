import { Component, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-video-section',
  templateUrl: './video-section.html',
  styleUrls: ['./video-section.css']
})
export class VideoSection implements AfterViewInit {

  ngAfterViewInit(): void {
    // Toggle menu
    (window as any).toggleMenu = () => {
      const nav = document.querySelector(".nav-menu");
      const burger = document.querySelector(".burger-menu");
      nav?.classList.toggle("active");
      burger?.classList.toggle("active");
    };

    const video = document.querySelector(".hero-video") as HTMLVideoElement | null;
    const btn = document.querySelector(".play-button") as HTMLElement | null;
    const icon = document.querySelector(".play-icon") as HTMLElement | null;

    if (video && btn && icon) {

      const updateButton = () => {
        if (video.paused) {
          icon.textContent = "▶"; // Play
          btn.setAttribute("aria-label", "Play video");
          btn.classList.remove("paused");
        } else {
          icon.textContent = "⏸"; // Pause
          btn.setAttribute("aria-label", "Pause video");
          btn.classList.add("paused");
        }
      };

      btn.addEventListener("click", () => {
        video.paused ? video.play() : video.pause();
      });

      video.addEventListener("play", updateButton);
      video.addEventListener("pause", updateButton);

      setTimeout(updateButton, 200);
    }
  }
}
