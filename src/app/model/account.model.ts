import {CustomerModel} from './customer.model';

export interface AccountModel{
  type: string
  id: string
  rib: string
  iban: string
  swift: string
  agency: string
  balance: number
  createdDate: string
  status: string
  customerDTO: CustomerModel
  interestRate?: number
  overdraft?: number
}



export interface AddAccountRequestModel{
  balance: number
  interestRate?: number
  overdraft?: number
  customerId: number
}


export interface BankAccountSearchRequestModel {
  rib?: string;
  swift?: string;
  agency?: string;
  createdDate?: string; // ou Date si tu préfères
  status?: string;
  customerName?: string;
}
