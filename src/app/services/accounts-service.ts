import { Injectable, inject } from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {environment} from '../../environment/environment';
import {Observable} from 'rxjs';
import {AccountDetails} from '../model/account-operations.model';
import {AccountModel, AddAccountRequestModel, BankAccountSearchRequestModel} from '../model/account.model';
import {User} from '../model/user.model';


@Injectable({
  providedIn: 'root'
})
export class AccountsService {
  private http = inject(HttpClient);


  public addSavingBankAccount(acc : AddAccountRequestModel): Observable<AccountModel>{
    return this.http.post<AccountModel>(environment.backendHost + "/add-sa-accounts", acc)
  }

  public addCurrentBankAccount(acc : AddAccountRequestModel): Observable<AccountModel>{
    return this.http.post<AccountModel>(environment.backendHost + "/add-cu-accounts", acc)
  }

  public getCustomerAccounts(customerId: number) : Observable<AccountModel[]>{
    return this.http.get<AccountModel[]>(environment.backendHost + "/customer-accounts/" + customerId);
  };

  public getCustomerCurrentAccounts(customerId: number) : Observable<AccountModel[]>{
    return this.http.get<AccountModel[]>(environment.backendHost + "/customer-currentAccounts/" + customerId);
  };

  public getCustomerSavingAccounts(customerId: number) : Observable<AccountModel[]>{
    return this.http.get<AccountModel[]>(environment.backendHost + "/customer-savingAccounts/" + customerId);
  };

  public getAccountAndOperations(accountId: string, page: number, size: number): Observable<AccountDetails> {
    return this.http.get<AccountDetails>(
      `${environment.backendHost}/accounts/${accountId}/pageOperations?page=${page}&size=${size}`
    );
  }

 public debit(accountId: string, amount: number, description: string){
    const data = {accountId : accountId, amount: amount, description: description}
      return this.http.post(environment.backendHost + "/accounts/debit", data);
  }

  public credit(accountId: string, amount: number, description: string){
    const data = {accountId : accountId, amount: amount, description: description}
    return this.http.post(environment.backendHost + "/accounts/credit", data);
  }

  public transfer(accountSource: string, accountDestination: string, amount: number, description: string){
    const data = {accountSource, accountDestination, amount, description}
    return this.http.post(environment.backendHost + "/accounts/transfer", data);
  }

  public getProfile(): Observable<User> {
    return this.http.get<User>("http://localhost:8081/profile");
  }

  public updateProfilePhoto(userId: number, formData: FormData): Observable<any> {
    return this.http.put("http://localhost:8081/users/" + userId + "/profile-photo" , formData, { responseType: 'text' });
  }


  public updatePassword(userId: number, oldPassword: string, newPassword: string): Observable<any> {
    const params = new HttpParams()
      .set('oldPassword', oldPassword)
      .set('newPassword', newPassword);

    return this.http.put( "http://localhost:8081/users/" + userId +"/password" , null, { params });
  }

  public searchAccounts(searchRequest: BankAccountSearchRequestModel): Observable<AccountModel[]> {
    return this.http.post<AccountModel[]>( environment.backendHost + "/accounts/search", searchRequest);
  }


}
