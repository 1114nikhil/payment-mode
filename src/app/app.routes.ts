import { Routes } from '@angular/router';
import { GooglePay } from './google-pay/google-pay';
import { ConfirmationPage } from './google-pay/confirmation-page/confirmation-page';

export const routes: Routes = [
    {path:'', component:GooglePay},
    {path:'confirmationPage',component:ConfirmationPage}
];
