import { Routes } from '@angular/router';
import { Search } from './components/search/search';
import { ReportfForm } from './pages/reportf-form/reportf-form';
import { ReportlForm } from './pages/reportl-form/reportl-form';
import { Login } from './components/login/login';
import { Home } from './pages/home/home';
import { BackButton } from './components/back-button/back-button';
import { LoginPage } from './pages/login-page/login-page';
import { Component } from '@angular/core';
import { SearchPage } from './pages/search-page/search-page';
import { MainDashboard } from './pages/main-dashboard/main-dashboard';
import { CreateaccountPage } from './pages/createaccount-page/createaccount-page';
import { ForgetpasswordPage } from './pages/forgetpassword-page/forgetpassword-page';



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
    }
];
