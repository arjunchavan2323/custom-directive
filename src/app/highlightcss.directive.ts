import { Directive, ElementRef, HostBinding, HostListener, OnInit, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appHighlightcss]'
})
export class HighlightcssDirective  implements OnInit{

  constructor(private _rendrer : Renderer2,
    private _eleref : ElementRef
  ) { }

  ngOnInit(): void {
    // this._eleref.nativeElement.style,"backgroundColor","red"
    // this._rendrer.setStyle(this._eleref.nativeElement, "backgroundColor", "red")
    
  }


  @HostListener('mouseover')
  onmouseover(){
    this._rendrer.setStyle(this._eleref.nativeElement, "backgroundColor", 'hotpink')
  }


  @HostListener('mouseout')
  onmouseout(){
    this._rendrer.setStyle(this._eleref.nativeElement, "backgroundColor", "blue")
  }


}
