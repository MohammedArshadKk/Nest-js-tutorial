import { Controller, Get } from '@nestjs/common';

@Controller('user')
export class UserController {
    // Get user details
    @Get()
    getUser() {
        return { id: 1, name: "arshad kk", age: 21 }
    }
}
