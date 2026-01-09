import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-navbar',
  imports: [],
  template: `
    <nav class="w-full h-12 flex items-center bg-primary px-8">
        <span class="text-primary-foreground font-mono">NgRx Brands</span>
    </nav>
  `,
  styles: ``,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class NavbarComponent {

}
