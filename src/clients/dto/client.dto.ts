import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty } from "class-validator";

export class RegisterClientRequest {

    @ApiProperty({example: "Abdillah Kim", description: "name of client"})
    @IsNotEmpty({message: "name is required"})
    public name: string;

    @ApiProperty({example: "4932487242487324032002hfn0384nd", description: 'client id'})
    @IsNotEmpty({message: "api_key is required"})
    public api_key: string;

    @ApiProperty({example: "kim@gmail.com", description: "email of client"})
    @IsNotEmpty({message: "email is required"})
    @IsEmail({}, {message: "invalid email"})
    public email: string;
}