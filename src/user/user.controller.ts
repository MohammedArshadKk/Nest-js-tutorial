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
import { UserService } from './user.service.js';

@Controller('user')
export class UserController {
    // GET /user?role=admin&age=21&search=arshad (multiple query params)
    constructor(private readonly UserService: UserService) { }
    @Get()
    getAllUsers(
        @Query('role') role?: string,
        @Query('age') age?: string,
        @Query() allQueries?: Record<string, string>,
    ) {
        return this.UserService.getAllUsers(role, age, allQueries);
    }

    // GET /user/headers (other decorator example: @Headers)
    @Get('headers')
    getWithHeaders(@Headers('user-agent') userAgent?: string) {
        return this.UserService.getWithHeaders(userAgent);
    }

    // GET /user/int/:id (param with ParseIntPipe)
    @Get('int/:id')
    getUserByIntId(@Param('id', ParseIntPipe) id: number) {
        return this.UserService.getUserByIntId(id);
    }

    // GET /user/:id (single route param)
    @Get(':id')
    getUser(@Param('id') id: string) {
        return this.UserService.getUser(id);
    }

    // GET /user/:id/posts/:postId (multiple route params + optional query)
    @Get(':id/posts/:postId')
    getUserPost(
        @Param('id') userId: string,
        @Param('postId') postId: string,
        @Query('includeComments') includeComments?: string,
    ) {
        return this.UserService.getUserPost(userId, postId, includeComments);
    }

    // POST /user (DTO body)
    @Post()
    @HttpCode(HttpStatus.CREATED)
    createUser(@Body() createUserDto: CreateUserDto) {
        return this.UserService.createUser(createUserDto);
    }

    // PUT /user/:id (full update with param + DTO body)
    @Put(':id')
    replaceUser(
        @Param('id') id: string,
        @Body() createUserDto: CreateUserDto,
    ) {
        return this.UserService.replaceUser(id, createUserDto);
    }

    // PATCH /user/:id (partial update with param + DTO body + optional query)
    @Patch(':id')
    updateUser(
        @Param('id') id: string,
        @Body() updateUserDto: UpdateUserDto,
        @Query('notify') notify?: string,
    ) {
        return this.UserService.updateUser(id, updateUserDto, notify);
    }

    // DELETE /user/:id?force=true (delete with param + optional query)
    @Delete(':id')
    deleteUser(
        @Param('id') id: string,
        @Query('force') force?: string,
    ) {
        return this.UserService.deleteUser(id, force);
    }
}
