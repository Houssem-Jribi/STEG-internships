import { Component, ChangeDetectionStrategy, signal } from '@angular/core';

@Component({
  selector: 'app-certificate-verification',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './certificate-verification.component.html',
  styleUrls: ['./certificate-verification.component.css'],
})
export class CertificateVerificationComponent {
  code = '';
  readonly loading = signal(false);
  readonly result = signal(false);

  onVerify(): void {
    if (!this.code) return;
    this.loading.set(true);
    setTimeout(() => {
      this.loading.set(false);
      this.result.set(true);
    }, 1000);
  }
}
