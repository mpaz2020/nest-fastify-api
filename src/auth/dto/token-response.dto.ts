import { ApiProperty } from '@nestjs/swagger';

class UserResponse {
    @ApiProperty()
    id: string;

    @ApiProperty()
    email: string;

    @ApiProperty({ required: false })
    firstName?: string;

    @ApiProperty({ required: false })
    lastName?: string;

    @ApiProperty({ example: ['user'] })
    roles: string[];
}

export class TokenResponseDto {
    @ApiProperty({
        example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
        description: 'JWT access token',
    })
    access_token: string;

    @ApiProperty({ type: UserResponse })
    user: UserResponse;
}