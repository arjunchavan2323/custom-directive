import { Element } from '@angular/compiler';
import { Directive, ElementRef, HostBinding, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appAngular]'
})
export class AngularDirective {

  constructor(private _eleref : ElementRef,
    private _rendrer : Renderer2
  ) { }


  @HostBinding('innerHTML') innerHtml : string ='i love Angular'
}
