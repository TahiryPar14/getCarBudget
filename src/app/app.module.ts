import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AppComponent } from './app.component';
import { NavbarComponent } from './navbar/navbar.component';
import { ProgrammeComponent } from './programme/programme.component';
import { FactureComponent } from './facture/facture.component';
import { GrapheComponent } from './graphe/graphe.component';
import { AppRoutingModule } from './app-routing.module';
import { BudgetComponent } from './budget/budget.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    ProgrammeComponent,
    FactureComponent,
    GrapheComponent,
    BudgetComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,   // pour ngModel
    AppRoutingModule
    // RouterModule.forRoot([]) // configure tes routes ici
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }