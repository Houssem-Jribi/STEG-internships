import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../../shared/shared.module';
import { CertificatesRoutingModule } from './certificates-routing.module';
import { CertificateListComponent } from './certificate-list/certificate-list.component';

@NgModule({
  declarations: [
    CertificateListComponent,
  ],
  imports: [
    CommonModule,
    SharedModule,
    CertificatesRoutingModule,
  ],
})
export class CertificatesModule {}
