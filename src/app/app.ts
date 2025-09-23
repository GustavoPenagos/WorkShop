import { Component, OnInit} from '@angular/core';
import { RouterOutlet, RouterModule, Router } from '@angular/router';
import { ReactiveFormsModule, FormsModule } from "@angular/forms";

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    RouterModule,
    ReactiveFormsModule,
    FormsModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  constructor (private router: Router){}
  ngOnInit(): void {
    this.router.navigate(['/login'], { replaceUrl: true });
  }
}
