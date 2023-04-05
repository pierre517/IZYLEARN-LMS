import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { AccountIconPipe } from './account-icon.pipe';

@NgModule({
  imports: [CommonModule],
  declarations: [AccountIconPipe],
  exports: [AccountIconPipe],
})
export class SharedModule {}
