import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';

@Injectable()
export class UserService {

    getAllUsers(role?: string, age?: string, allQueries?: any) {
        return {
            message: 'Fetched users with query params',
            filters: { role, age },
            allQueries,
        };
    }
    getWithHeaders(userAgent?: string) {
        return {
            message: 'Header read successfully',
            userAgent,
        };
    }

    getUserByIntId(id: number) {
        return {
            id,
            type: typeof id,
            message: 'User found with numeric id',
        };
    }
    getUser(id: string) {
        return {
            id,
            name: 'arshad kk',
            age: 21,
            message: 'User found with id',
        };
    }

    getUserPost(userId: string, postId: string, includeComments?: string) {
        return {
            message: 'Fetched user post with multiple params',
            userId,
            postId,
            includeComments: includeComments === 'true',
        };
    }
    createUser(createUserDto?: CreateUserDto) {
        if (createUserDto?.age == null) {
            throw new BadRequestException('age is required');
        }
        return {
            message: 'User created successfully',
            data: createUserDto,
        };
    }

    replaceUser(id: string, createUserDto: CreateUserDto) {
        return {
            message: 'User replaced successfully (PUT)',
            id,
            data: createUserDto,
        };
    }

    updateUser(id: string, updateUserDto: UpdateUserDto, notify?: string) {
        return {
            message: 'User updated successfully (PATCH)',
            id,
            notify: notify === 'true',
            data: updateUserDto,
        };
    }

    deleteUser(id: string, force?: string) {
        return {
            message: 'User deleted successfully',
            id,
            force: force === 'true',
        };
    }
}
