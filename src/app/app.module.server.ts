import { NgModule } from '@angular/core';
import { ServerModule } from '@angular/platform-server'; // Importer le module serveur
import { AppModule } from './app.module'; // Importer le module principal
import { AppComponent } from './app.component';

@NgModule({
  imports: [
    AppModule, // Importation du module principal
    ServerModule // Le module serveur Angular
  ],
  bootstrap: [AppComponent]
})
export class AppServerModule {} // C'est ici qu'on exporte AppServerModule