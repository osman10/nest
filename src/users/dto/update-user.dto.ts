import {CreateUserDto} from "./create-user.dto.js";
import {PartialType} from "@Nestjs/mapped-types";

export class UpdateUserDto extends PartialType(CreateUserDto){
    
}
