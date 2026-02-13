import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { User } from './user.model';
import { JwtGuard } from '../auth/guard/jwt.guard';

@Controller('users')
@UseGuards(JwtGuard)
export class UsersController {
  constructor(@InjectModel(User) private userModel: typeof User) {}

  @Get()
  findAll() {
    return this.userModel.findAll({
      attributes: { exclude: ['password'] },
    });
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.userModel.findByPk(id, {
      attributes: { exclude: ['password'] },
    });
  }
}
