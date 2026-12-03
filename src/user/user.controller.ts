import {
  Body,
  Controller,
  Delete,
  Get,
  Headers,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';

@Controller('user')
export class UserController {
  // GET /user?role=admin&age=21&search=arshad (multiple query params)
  @Get()
  getAllUsers(
    @Query('role') role?: string,
    @Query('age') age?: string,
    @Query() allQueries?: Record<string, string>,
  ) {
    return {
      message: 'Fetched users with query params',
      filters: { role, age },
      allQueries,
    };
  }

  // GET /user/headers (other decorator example: @Headers)
  @Get('headers')
  getWithHeaders(@Headers('user-agent') userAgent?: string) {
    return {
      message: 'Header read successfully',
      userAgent,
    };
  }

  // GET /user/int/:id (param with ParseIntPipe)
  @Get('int/:id')
  getUserByIntId(@Param('id', ParseIntPipe) id: number) {
    return {
      id,
      type: typeof id,
      message: 'User found with numeric id',
    };
  }

  // GET /user/:id (single route param)
  @Get(':id')
  getUser(@Param('id') id: string) {
    return {
      id,
      name: 'arshad kk',
      age: 21,
      message: 'User found with id',
    };
  }

  // GET /user/:id/posts/:postId (multiple route params + optional query)
  @Get(':id/posts/:postId')
  getUserPost(
    @Param('id') userId: string,
    @Param('postId') postId: string,
    @Query('includeComments') includeComments?: string,
  ) {
    return {
      message: 'Fetched user post with multiple params',
      userId,
      postId,
      includeComments: includeComments === 'true',
    };
  }

  // POST /user (DTO body)
  @Post()
  @HttpCode(HttpStatus.CREATED)
  createUser(@Body() createUserDto: CreateUserDto) {
    return {
      message: 'User created successfully',
      data: createUserDto,
    };
  }

  // PUT /user/:id (full update with param + DTO body)
  @Put(':id')
  replaceUser(
    @Param('id') id: string,
    @Body() createUserDto: CreateUserDto,
  ) {
    return {
      message: 'User replaced successfully (PUT)',
      id,
      data: createUserDto,
    };
  }

  // PATCH /user/:id (partial update with param + DTO body + optional query)
  @Patch(':id')
  updateUser(
    @Param('id') id: string,
    @Body() updateUserDto: UpdateUserDto,
    @Query('notify') notify?: string,
  ) {
    return {
      message: 'User updated successfully (PATCH)',
      id,
      notify: notify === 'true',
      data: updateUserDto,
    };
  }

  // DELETE /user/:id?force=true (delete with param + optional query)
  @Delete(':id')
  deleteUser(
    @Param('id') id: string,
    @Query('force') force?: string,
  ) {
    return {
      message: 'User deleted successfully',
      id,
      force: force === 'true',
    };
  }
}
