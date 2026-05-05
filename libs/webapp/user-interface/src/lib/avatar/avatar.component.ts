import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core'
import { Avatar, getAvatar } from '@izylearn/shared/models'
import domtoimage from 'dom-to-image'
import produce from 'immer'
import { AccountIconPipe } from '../../../../../shared/src/lib/pipes/account-icon.pipe';
import { NgFor, NgIf, NgStyle } from '@angular/common';
import { NbTooltipModule } from '@nebular/theme';

@Component({
    selector: 'izylearn-avatar',
    templateUrl: './avatar.component.html',
    styleUrls: ['./avatar.component.scss'],
    standalone: true,
    imports: [
        NbTooltipModule,
        NgFor,
        NgIf,
        NgStyle,
        AccountIconPipe,
    ],
})
export class AvatarComponent implements OnInit {
  @Input() avatar: Avatar | undefined

  @Input() size = '20'

  @Output() avatarChange = new EventEmitter<Avatar>()

  ngOnInit(): void {
    this.generateBinary()
  }
  generateBinary() {
    const html = document.querySelector('#avatar')
    if (html)
      toSVG(html).then((value) => {
        if (this.avatar) {
          this.avatarChange.emit(
            produce(this.avatar, (draft) => {
              draft.binarie = value as string
            })
          )
        }
      })
  }
  reload() {
    this.avatar = getAvatar()
    this.generateBinary()
  }
}

async function toSVG(html: Node) {
  const blob = await domtoimage.toBlob(html)
  const b64 = await new Promise((resolve, _) => {
    const reader = new FileReader()
    reader.onloadend = () => resolve(reader.result)
    reader.readAsDataURL(blob)
  })

  return b64
}
