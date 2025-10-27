export interface User {
  id:           number;
  username:     string;
  name:     string;
  email:     string;
  profilePhoto: string;
  appRoles:     AppRole[];
}

export interface AppRole {
  id:       number;
  roleName: string;
}
