import { NgModule, Optional, SkipSelf } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TranslocoModule } from '@jsverse/transloco';

import { PublicLayoutComponent } from './layout/public-layout/public-layout.component';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';
import { SidebarComponent } from './layout/sidebar/sidebar.component';
import { TopbarComponent } from './layout/topbar/topbar.component';

/**
 * CoreModule — application-wide infrastructure.
 * Declares the two layouts (+ their sidebar/topbar) and is imported
 * exactly once, by AppModule. Global singleton services use
 * `providedIn: 'root'`, so they are not re-registered here.
 */
@NgModule({
  declarations: [
    PublicLayoutComponent,
    MainLayoutComponent,
    SidebarComponent,
    TopbarComponent,
  ],
  imports: [
    CommonModule,
    RouterModule,
    TranslocoModule,
  ],
  exports: [
    PublicLayoutComponent,
    MainLayoutComponent,
  ],
})
export class CoreModule {
  constructor(@Optional() @SkipSelf() parentModule: CoreModule | null) {
    if (parentModule) {
      throw new Error('CoreModule has already been loaded. Import it only in AppModule.');
    }
  }
}
