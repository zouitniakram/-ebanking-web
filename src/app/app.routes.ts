import { Routes } from '@angular/router';
import {Customers} from './customers/customers';
import {Accounts} from './accounts/accounts';
import {NewCustomer} from './new-customer/new-customer';
import {CustomerAccounts} from './customer-accounts/customer-accounts';
import {Login} from './login/login';
import {AuthGuard} from './auth/auth-guard';
import {Operations} from './operations/operations';
import {Profile} from './profile/profile';
import {SearchAccounts} from './search-accounts/search-accounts';
import {AddAccounts} from './add-accounts/add-accounts';
import {MyCustomerInfo} from './my-customer-info/my-customer-info';
import {MyCustomerAccounts} from './my-customer-accounts/my-customer-accounts';
import {MyCustomerOperation} from './my-customer-operation/my-customer-operation';
import {HomeUser} from './home-user/home-user';
import {HomeAdmin} from './home-admin/home-admin';
import {Redirect} from './auth/redirect';

export const routes: Routes = [
  { path: 'login', component: Login },

  { path: 'c-home', component: HomeUser,  canActivate: [AuthGuard], data: { role: 'USER' }},

  { path: 'customers', component: Customers, canActivate: [AuthGuard], data: { role: 'ADMIN' } },
  { path: 'accounts', component: Accounts, canActivate: [AuthGuard], data: { role: 'ADMIN' } },
  { path: 'new-customer', component: NewCustomer, canActivate: [AuthGuard], data: { role: 'ADMIN' } },
  { path: 'customer-accounts/:id', component: CustomerAccounts, canActivate: [AuthGuard], data: { role: 'ADMIN' } },
  { path: 'account-operations/:id', component: Operations,  canActivate: [AuthGuard], data: { role: 'ADMIN' }},
  { path: 'search-accounts', component: SearchAccounts,  canActivate: [AuthGuard], data: { role: 'ADMIN' }},
  { path: 'add-accounts', component: AddAccounts,  canActivate: [AuthGuard], data: { role: 'ADMIN' }},


  { path: 'me', component: MyCustomerInfo, canActivate: [AuthGuard], data: { role: 'USER' } },
  { path: 'my-accounts', component: MyCustomerAccounts, canActivate: [AuthGuard], data: { role: 'USER' } },
  { path: 'my-operations', component: MyCustomerOperation, canActivate: [AuthGuard], data: { role: 'USER' } },

  { path: 'profile', component: Profile,  canActivate: [AuthGuard], data: { role: 'USER' }},

  { path: 'c-home', component: HomeUser,  canActivate: [AuthGuard], data: { role: 'USER' }},
  { path: 'a-home', component: HomeAdmin,  canActivate: [AuthGuard], data: { role: 'USER' }},






  { path: '', component: Redirect}
];
