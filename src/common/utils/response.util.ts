import { FindOptionsOrderValue } from "typeorm";

export class ApiResponse<T> {
    public success: boolean;
    public message: string;
    public payload?: T;
    public properties?: Properties;
    public errors: T

    constructor(params: {
        success: boolean,
        message: string,
        payload?: T,
        errors?: T,
        properties?: Properties,
        
    }){
        this.success = params.success;
        this.message = params.message;
        this.payload = params.payload,
        this.properties = params.properties;
        this.errors = params.errors;
    }

    public static success<T>(message: string, payload?: T, properties?: Properties) {
        return new ApiResponse<T>({
            message: message,
            success: true,
            payload: payload,
            properties: properties
        })
    }

    public static error<T>(message: string, errors?: T){
        return new ApiResponse<T>({
            message: message,
            success: false,
            errors: errors
        })
    }
}

type Properties = { 
    page_size: number,
    page: number, 
    order_by: FindOptionsOrderValue, 
    total_data: number, 
    total_page: number 
}