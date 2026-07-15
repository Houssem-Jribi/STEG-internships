import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { CatalogueComponent } from './catalogue/catalogue.component';
import { ProjectDetailComponent } from './project-detail/project-detail.component';
import { ApplyComponent } from './apply/apply.component';
import { TrackingComponent } from './tracking/tracking.component';
import { CertificateVerificationComponent } from './certificate-verification/certificate-verification.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'catalogue', component: CatalogueComponent },
  { path: 'catalogue/:id', component: ProjectDetailComponent },
  { path: 'postuler/:projectId', component: ApplyComponent },
  { path: 'suivi', component: TrackingComponent },
  { path: 'verification-attestation', component: CertificateVerificationComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PublicPortalRoutingModule {}
