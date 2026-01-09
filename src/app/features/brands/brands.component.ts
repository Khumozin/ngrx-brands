import { ChangeDetectionStrategy, Component } from "@angular/core";
import { RouterOutlet } from "@angular/router";

@Component({
  selector: "app-brands",
  imports: [RouterOutlet],

  template: `
    <div class="w-full h-full flex">
        <div class="w-1/5 p-4">
            <router-outlet />
        </div>
        <div class="flex-1 p-4">
            <router-outlet name="content" />
        </div>
    </div>
  `,
  styles: ``,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class BrandsComponent {}
