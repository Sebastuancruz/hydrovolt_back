/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable prettier/prettier */
import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { AuthService } from './auth.service';
import { ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { AuthEntity } from './entities/auth.entity';
import { LoginDto } from './dto/login.dto';
import { CreateUserDto } from './dto/create-user.dto';
import { Public } from './public.decorator';


@Controller('auth')
@ApiTags('auth')  
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post('login')
    async login(@Body() loginDto: LoginDto) {
    const user = await this.authService.validateUser(loginDto);

    return this.authService.login(user);
  }

  @Public()
  @Post('register')
  async register(@Body() createUserDto: CreateUserDto) {
    return this.authService.register(createUserDto);
  }

  @Post('confirm/:id')
  async confirmRegistration(@Param('id') id: string){
    return this.authService.confirm(+id);  
  }

  @Get('users')
  async getAllUsers(){
    return this.authService.user.findMany();
  }

}
