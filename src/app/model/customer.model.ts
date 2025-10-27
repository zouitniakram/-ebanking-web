export interface CustomerModel{
  id : number;
  name : string;
  email : string;
  cin: string;
  phoneNumber: string;
  postalAddress: string;
  birthDate: string;          // ISO string (ex: "2025-10-16")
  registrationDate: string;   // ISO string
  profession: string;
}
