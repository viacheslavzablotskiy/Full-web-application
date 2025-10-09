import { Exclude } from 'class-transformer';

export class UserEntity {
  id: number;
  login: string;
  email: string;
  phone?: string;
  age?: number;
  hobby?: string;
  about?: string;

  @Exclude()
  password: string;

  constructor(partial: Partial<UserEntity>) {
    Object.assign(this, partial);
  }
}