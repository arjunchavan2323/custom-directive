import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appTolowercase]'
})
export class TolowercaseDirective {

  constructor(private _eleref : ElementRef,
    private _rendrer : Renderer2
  ) { }


  @HostListener('keyup', ['$event'])
  onkeyupevent(eve:Event){
    let inputcontrol=eve.target as HTMLInputElement;
    let val=inputcontrol.value.toLowerCase()
    inputcontrol.value=val
  }

  

}
