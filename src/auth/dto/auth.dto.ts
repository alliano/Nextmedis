import { IsEmail, IsNotEmpty } from "class-validator";

export class LoginRequestDTO {
    @IsEmail({}, {message: "email is invalid"})
    @IsNotEmpty({message: "email is required"})
    email: string;

    @IsNotEmpty({message: "password is required"})
    password: string;
}



export class RenewTokenReqeust {
    
    @IsNotEmpty({message: "refreshToken is required"})
    public refreshToken: string;
}