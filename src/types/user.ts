export interface User {
  id: string;
  email: string;
  displayName: string;
  avatar?: string;
  phone?: string;
  addresses: Address[];
  defaultAddressId?: string;
}

export interface Address {
  id: string;
  label: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  isDefault: boolean;
}

export interface AuthCredentials {
  email: string;
  password: string;
}

export interface RegisterPayload extends AuthCredentials {
  displayName: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}
