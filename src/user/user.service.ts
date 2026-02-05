import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UserService {
  constructor(@InjectRepository(User) private repo: Repository<User>) {}

  findByEmail(email: string) {
    return this.repo.findOneBy({ email });
  }
  async create(name: string, email: string, password: string) {
    const hash = await bcrypt.hash(password, 10);
    return this.repo.save({ name, email, password: hash });
  }
}
