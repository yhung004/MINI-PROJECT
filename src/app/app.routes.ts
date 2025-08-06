import { Routes } from '@angular/router';
import { ReportfForm } from './pages/reportf-form/reportf-form';
import { ReportlForm } from './pages/reportl-form/reportl-form';
import { Home } from './pages/home/home';
import { LoginPage } from './pages/login-page/login-page';
import { SearchPage } from './pages/search-page/search-page';
import { MainDashboard } from './pages/main-dashboard/main-dashboard';
import { CreateaccountPage } from './pages/createaccount-page/createaccount-page';
import { ForgetpasswordPage } from './pages/forgetpassword-page/forgetpassword-page';
import { ForgetpasswordNumber } from './pages/forgetpassword-number/forgetpassword-number';
import { MyListedItems } from './components/my-listed-items/my-listed-items';
import { Messages } from './components/messages/messages';
import { AdminDashboard } from './components/admin-dashboard/admin-dashboard';


export const routes: Routes = [
   {
    path: '',
    component: Home
   },
   {
    path:'search-page',
    component:SearchPage
},
    {
        path:'reportl',
        component: ReportlForm
    },
    {
        path: 'reportf',
        component: ReportfForm
    },
   
    {
        path:'login',
        component:LoginPage
    },
    {
        path:'signin',
        component:MainDashboard
    },
    {
        path:'create_account',
        component:CreateaccountPage
    },
    {
        path:'forget_password',
        component:ForgetpasswordPage
    },
    {
        path:'forget_number',
        component:ForgetpasswordNumber
    },
    {
        path:'my_items',
        component:MyListedItems
    },
    {
        path:'messages',
        component:Messages
    },
    {
        path:'admin',
        component:AdminDashboard
    }
];

