import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { FactureComponent } from './facture/facture.component';
import { ProgrammeComponent } from './programme/programme.component';
import { GrapheComponent } from './graphe/graphe.component';
import { BudgetComponent } from './budget/budget.component';


const routes: Routes = [

  { path : 'home', component: HomeComponent },
  { path : 'facture', component: FactureComponent },
  { path : 'programme', component: ProgrammeComponent },
  { path : 'graphe', component: GrapheComponent },
  { path : 'budget', component: BudgetComponent},
  { path : '**', redirectTo:''}

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
