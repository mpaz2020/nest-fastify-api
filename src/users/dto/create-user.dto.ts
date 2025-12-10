import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsOptional, IsString, MinLength } from 'class-validator';


export class CreateUserDto {
    @ApiProperty({ example: 'user@example.com' })
    @IsEmail()
    email: string;

    @ApiProperty()
    @IsString()
    @MinLength(6)
    password: string;

    @ApiProperty({ example: 'John' })
    @IsString()
    @IsOptional()
    firstName?: string;

    @ApiProperty({ example: 'Doe' })
    @IsString()
    @IsOptional()
    lastName?: string;

    @ApiProperty()
    roles: string[];
}