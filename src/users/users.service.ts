import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';


@Injectable()
export class UsersService {
    private users = [
        {
            "id": 1,
            "name": "Patricia Labsack",
            "email": "patricia@gmail.com",
            "role": "ENGINEER"
        },
        {
            "id": 2,
            "name": "Chelsey Dietrich",
            "email": "chelsey@gmail.com",
            "role": "ADMIN"
        },
        {
            "id": 3,
            "name": "Leanne Graham",
            "email": "leanne@gmail.com",
            "role": "INTERN"
        },
        {
            "id": 4,
            "name": "Ervin Howell",
            "email": "ervin@gmail.com",
            "role": "ENGINEER"
        },
        {
            "id": 5,
            "name": "Clementine Bauch",
            "email": "clementine@gmail.com",
            "role": "ADMIN"
        },
        {
            "id": 6,
            "name": "Kurtis Weissnat",
            "email": "kurtis@gmail.com",
            "role": "INTERN"
        },
        {
            "id": 7,
            "name": "Nicholas Runolfsdottir",
            "email": "nicholas@gmail.com",
            "role": "ENGINEER"
        }
    ]

    findAll(role?: 'INTERN' | 'ENGINEER' | 'ADMIN') {
        if (role) {
            return this.users.filter(user => user.role === role)
        }
        return this.users
    }

    findOne(id: number) {
        const user = this.users.find(user => user.id === id)
        return user;
    }

    create(createUserDto: CreateUserDto) {
        const usersByHighestId = [...this.users].sort((a, b) => b.id - a.id)
        const newUser = {
            id: usersByHighestId[0].id + 1,
            ...createUserDto
        }
        this.users.push(newUser)
        return newUser
    }

    update(id: number, updateUserDto: UpdateUserDto) {
        this.users = this.users.map(user => {
            if (user.id === id) {
                return { ...user, ...updateUserDto }
            }
            return user;
        })
        return this.findOne(id)
    }

    delete(id: number){
        const removedUser = this.findOne(id)
        this.users = this.users.filter(user => user.id !==id)
        return removedUser
    }

}
