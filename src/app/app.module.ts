import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { HighlightcssDirective } from './highlightcss.directive';
import { BindingDirective } from './binding.directive';
import { TolowercaseDirective } from './tolowercase.directive';
import { CreditecardDirective } from './creditecard.directive';
import { AngularDirective } from './angular.directive';

@NgModule({
  declarations: [
    AppComponent,
    HighlightcssDirective,
    BindingDirective,
    TolowercaseDirective,
    CreditecardDirective,
    AngularDirective
  ],
  imports: [
    BrowserModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
