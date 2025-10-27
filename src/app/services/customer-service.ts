import { Injectable, inject } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {CustomerModel} from '../model/customer.model';
import {environment} from '../../environment/environment';
import {AccountModel} from '../model/account.model';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {
  private http = inject(HttpClient);


  public getCustomers(): Observable<CustomerModel[]>{
    return this.http.get<CustomerModel[]>(environment.backendHost + "/customers")
  }

  public searchCustomers(keyword : string): Observable<CustomerModel[]>{
    return this.http.get<CustomerModel[]>(environment.backendHost + "/customers/search?keyword="+keyword)
  }

  public saveCustomer(customer : CustomerModel): Observable<CustomerModel>{
    return this.http.post<CustomerModel>(environment.backendHost + "/customers", customer)
  }
  public deleteCustomers(id : number){
    return this.http.delete(environment.backendHost + "/customers/" + id)
  }

  // Mettre à jour un client existant
  public updateCustomer(id: number, customer: CustomerModel): Observable<CustomerModel> {
    return this.http.put<CustomerModel>(environment.backendHost + "/customers/" + id, customer);
  }

  public getMyInfo(): Observable<CustomerModel> {
    return this.http.get<CustomerModel>(environment.backendHost + "/me"); // ton endpoint sécurisé backend
  }

  public getMyCurrentAccounts(): Observable<AccountModel[]> {
    return this.http.get<AccountModel[]>(environment.backendHost + "/my-cu-accounts");
  }

  public getMySavingAccounts(): Observable<AccountModel[]> {
    return this.http.get<AccountModel[]>(environment.backendHost + "/my-sa-accounts");
  }
}
