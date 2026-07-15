import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../../shared/shared.module';
import { AuditRoutingModule } from './audit-routing.module';
import { AuditLogComponent } from './audit-log/audit-log.component';

@NgModule({
  declarations: [
    AuditLogComponent,
  ],
  imports: [
    CommonModule,
    SharedModule,
    AuditRoutingModule,
  ],
})
export class AuditModule {}
