import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../../shared/shared.module';
import { PublicPortalRoutingModule } from './public-portal-routing.module';
import { HomeComponent } from './home/home.component';
import { CatalogueComponent } from './catalogue/catalogue.component';
import { ProjectDetailComponent } from './project-detail/project-detail.component';
import { ApplyComponent } from './apply/apply.component';
import { TrackingComponent } from './tracking/tracking.component';
import { CertificateVerificationComponent } from './certificate-verification/certificate-verification.component';

@NgModule({
  declarations: [
    HomeComponent,
    CatalogueComponent,
    ProjectDetailComponent,
    ApplyComponent,
    TrackingComponent,
    CertificateVerificationComponent,
  ],
  imports: [
    CommonModule,
    SharedModule,
    PublicPortalRoutingModule,
  ],
})
export class PublicPortalModule {}
