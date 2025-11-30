import { Injectable } from "@nestjs/common";

@Injectable()
export class ApplicationContext{
    
    private readonly context: Map<string, any> = new Map<string, any>();

    public set(key: string, val: any){
        this.context.set(key, val);
    }

    public get<T>(key: string): null | T {
        return this.context.get(key);
    }
}