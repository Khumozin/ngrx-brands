import { Component } from "@angular/core";
import { RouterOutlet } from "@angular/router";
import NavbarComponent from "./core/ui/navbar.component";
import { HlmToasterImports } from "@spartan-ng/helm/sonner";

@Component({
  selector: "app-root",
  template: `
    <app-navbar />
    <hlm-toaster />
    <div class="w-full h-svh">
      <router-outlet />
    </div>
  `,
  styles: [],
  imports: [RouterOutlet, NavbarComponent, HlmToasterImports],
})
export class AppComponent {
  title = "ngrx-brands";
}
