// Type definitions for JSON fixture data

export interface UserData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role?: string;
}

export interface UsersFixture {
  validUser: UserData;
  adminUser: UserData;
  invalidUser: Pick<UserData, 'email' | 'password'>;
}

export interface ProductData {
  name: string;
  description: string;
  price: number;
  category: string;
  inStock: boolean;
}

export interface ProductsFixture {
  sampleProduct: ProductData;
}

// Re-export fixture data with proper typing
import usersData from './users.json';
import productsData from './products.json';

export const users: UsersFixture = usersData as UsersFixture;
export const products: ProductsFixture = productsData as ProductsFixture;