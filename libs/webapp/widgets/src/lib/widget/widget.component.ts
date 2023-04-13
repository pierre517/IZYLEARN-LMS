import { ComponentType } from '@angular/cdk/portal'
import {
  Component,
  ElementRef,
  Input,
  OnInit,
  ViewChild,
  ViewContainerRef,
} from '@angular/core'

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
})
export class WidgetComponent implements OnInit {
  @Input() width: WidgetWidth = WidgetWidth.FULL

  @Input() color = 'ffffff'

  @Input() title = ''

  @Input() content!: ComponentType<any>

  @ViewChild('dynamic', {
    read: ViewContainerRef,
    static: true,
  })
  dynamic!: ViewContainerRef

  constructor(private element: ElementRef) {}
  ngOnInit(): void {
    ;(this.element.nativeElement as HTMLElement).classList.add(
      'col-lg-' + this.width
    )
    this.dynamic.createComponent(this.content)
  }
}
