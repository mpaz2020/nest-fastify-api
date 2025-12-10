import { NestFactory } from '@nestjs/core';
import { AppModule } from '../src/app.module';
import { UsersService } from '../src/users/users.service';
import * as bcrypt from 'bcrypt';

async function bootstrap() {
    const app = await NestFactory.createApplicationContext(AppModule);
    const usersService = app.get(UsersService);

    try {
        // Create admin user
        const adminPassword = await bcrypt.hash('admin123', 10);
        await usersService.create({
            email: 'admin@example.com',
            password: adminPassword,
            firstName: 'Admin',
            lastName: 'User',
            roles: ['admin', 'user'],
        });

        // Create regular user
        const userPassword = await bcrypt.hash('user123', 10);
        await usersService.create({
            email: 'user@example.com',
            password: userPassword,
            firstName: 'Regular',
            lastName: 'User',
            roles: ['user'],
        });

        console.log('Seed data created successfully!');
        console.log('Admin: admin@example.com / admin123');
        console.log('User: user@example.com / user123');
    } catch (error) {
        console.error('Error seeding data:', error);
    } finally {
        await app.close();
    }
}

bootstrap();