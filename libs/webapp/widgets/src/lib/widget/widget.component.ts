import { ComponentType } from '@angular/cdk/portal'
import { NgStyle } from '@angular/common'
import {
  Component,
  ElementRef,
  Input,
  OnInit,
  ViewChild,
  ViewContainerRef,
  inject
} from '@angular/core'
import { NbCardModule } from '@nebular/theme'

export class WidgetWidth {
  public static HALF = 6
  public static ONE_THIRD = 4
  public static TWO_THIRD = 8
  public static FULL = 12
}

export interface Widget {
  uuid: string
  title: string
}

@Component({
    selector: 'izylearn-widget',
    templateUrl: './widget.component.html',
    styleUrls: ['./widget.component.scss'],
    standalone: true,
    imports: [NbCardModule, NgStyle],
})
export class WidgetComponent implements OnInit {
  private element = inject(ElementRef)

  @Input() width: WidgetWidth = WidgetWidth.FULL

  @Input() color = 'ffffff'

  @Input() title = ''

  @Input() content!: ComponentType<any>

  @ViewChild('dynamic', {
    read: ViewContainerRef,
    static: true,
  })
  dynamic!: ViewContainerRef


  ngOnInit(): void {
    ;(this.element.nativeElement as HTMLElement).classList.add(
      'col-lg-' + this.width
    )
    this.dynamic.createComponent(this.content)
  }
}
