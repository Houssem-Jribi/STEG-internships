import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../../shared/shared.module';
import { NotificationsRoutingModule } from './notifications-routing.module';
import { NotificationPageComponent } from './notification-page/notification-page.component';

@NgModule({
  declarations: [
    NotificationPageComponent,
  ],
  imports: [
    CommonModule,
    SharedModule,
    NotificationsRoutingModule,
  ],
})
export class NotificationsModule {}
