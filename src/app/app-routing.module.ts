import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AboutusComponent } from './aboutus/aboutus.component';
import { ContactComponent } from './contact/contact.component';
import { AchievementComponent } from './achievement/achievement.component';
import { ExpertiseComponent } from './expertise/expertise.component';
import { ExpertiseDetailsComponent } from './expertise-details/expertise-details.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'aboutus', component: AboutusComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'achievement', component: AchievementComponent},
  { path: 'expertise', component: ExpertiseComponent },
  { path: 'expertisedetails', component: ExpertiseDetailsComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
