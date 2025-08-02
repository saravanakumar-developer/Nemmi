import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import { ProjectsComponent } from './projects/projects.component';
import { TestmonialComponent } from './testmonial/testmonial.component';
import { AboutusComponent } from './aboutus/aboutus.component';
import { HomecarousleComponent } from './homecarousle/homecarousle.component';
import { ContactComponent } from './contact/contact.component';
import { AchievementComponent } from './achievement/achievement.component';
import { ExpertiseComponent } from './expertise/expertise.component';
import { ExpertiseDetailsComponent } from './expertise-details/expertise-details.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    HeaderComponent,
    FooterComponent,
    ProjectsComponent,
    TestmonialComponent,
    AboutusComponent,
    HomecarousleComponent,
    ContactComponent,
    AchievementComponent,
    ExpertiseComponent,
    ExpertiseDetailsComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [
    provideClientHydration()
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
