import { Directive, ElementRef, HostListener, OnInit, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appCreditecard]'
})
export class CreditecardDirective implements OnInit{

  constructor(private _eleref : ElementRef,
    private _rendrer : Renderer2
  ) { }

  ngOnInit(): void {
    let strong=this._rendrer.createElement('strong')
    this._rendrer.addClass(strong, 'text-danger')
    this._rendrer.addClass(strong, 'd-none')
    const msg=this._rendrer.createText('pls enter valid number')
    this._rendrer.appendChild(strong, msg)
    this._rendrer.appendChild(this._eleref.nativeElement.parentElement, strong)

  }



  @HostListener('input', ['$event'])
  onkeypcrea(eve:Event){
    let inputcontrol=eve.target as HTMLInputElement;
    let val=inputcontrol.value.replace(/\s+/g, '')
   

    if(val.length > 16){
      val=val.substring(0, 16)
       
    }
    if(/[^\d]/.test(val)){
      inputcontrol.nextElementSibling?.classList.remove('d-none')
    }else{
      inputcontrol.nextElementSibling?.classList.add('d-none')

    }
    val=this.chunckarrfun(val)
    inputcontrol.value=val

  }

  chunckarrfun(str:string){
    let chunkArr:Array<string>=[]
    for(let i=0; i < str.length; i = i+4){
      let v=str.slice(i, i+4)
      chunkArr.push(v)
      
    }
    return chunkArr.join(' ')

    
  }

}
