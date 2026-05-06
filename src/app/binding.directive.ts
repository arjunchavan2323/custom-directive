import { Directive, ElementRef, HostBinding, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appBinding]'
})
export class BindingDirective {

  constructor(private _eleref : ElementRef,
    private _rendrer : Renderer2
  ) { }



  @HostBinding('style.backgroundColor') bgcolor :string ='orange'



  @HostListener('mouseover')
  onmouseove1(){
    this.bgcolor='yellow'
  }

  @HostListener('mouseout')
  onmouseour(){
    this.bgcolor='transparent'
  }

}
