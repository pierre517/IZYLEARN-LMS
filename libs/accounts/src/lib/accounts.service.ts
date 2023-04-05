import { Injectable } from '@angular/core'
import { NbToastrService } from '@nebular/theme'

@Injectable({
  providedIn: 'root',
})
export class AccountsService {
  constructor(
    private toast: NbToastrService
  ){}
}
