import { CommonModule } from '@angular/common'
import { NgModule } from '@angular/core'
import { AccountIconPipe } from './pipes/account-icon.pipe'

@NgModule({
    imports: [CommonModule, AccountIconPipe],
    exports: [AccountIconPipe],
})
export class SharedModule {}
