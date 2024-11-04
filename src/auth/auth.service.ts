import { CreateUserDto } from './dto/create-user.dto';
import { LoginDto } from './dto/login.dto';
/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { Injectable, Logger, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { AuthEntity } from './entities/auth.entity';
import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class AuthService extends PrismaClient{

  private readonly logger = new Logger('AuthService');

  constructor(private jwtService: JwtService) {
    super();
  }

  onModuleInit() {
    this.$connect();
    this.logger.log('DB connected');
  }

  async validateUser(loginDto:LoginDto): Promise<any> {

    const { email, password } = loginDto;

    const user = await this.user.findUnique({ where: { email, status:true } });
    if (user && (await bcrypt.compare(password, user.password))) {
      return user;
    }

    throw new UnauthorizedException('Invalid credentials');
  }

  async login(user: any) {
    const payload = { 
      userId: user.id, 
      email: user.email 
    };



    return {
      access_token: this.jwtService.sign(payload),
      name: user.name,
      lastname: user.lastname,
      id: user.id,
      mensaje: 'Prueba Docker'
    };
  }

  async register(createUserDto: CreateUserDto){
    const {email, password, name, lastname} = createUserDto;

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await this.user.create({
      data: {
        email,
        password: hashedPassword,
        name,
        lastname
      },
    });
    return user;
  }

  async confirm(id: number){
    const user = await this.user.update({
      where: {id},
      data: {
        status: true
      }
    });
    return user;
  }

}
