import { ArgumentsHost, BadRequestException, Catch, ConflictException, ExceptionFilter, HttpException, HttpStatus, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { Response } from 'express';
import { ApiResponse } from '../utils/response.util';

@Catch(BadRequestException, NotFoundException, HttpException)
export class ErrorFilter<T> implements ExceptionFilter {
  catch(exception: T, host: ArgumentsHost) {
    console.log((exception as any).getResponse())
    const response: Response = host.switchToHttp().getResponse();
    if(exception instanceof BadRequestException) {
      const errors = exception.getResponse() as any;
      const resp = errors.message.map((e: any) => ({field: e.split(" ")[0], message: e}))
      response.status(HttpStatus.BAD_REQUEST).json(ApiResponse.error("Badrequest", resp));
      return;
    }
    
    else if(exception instanceof NotFoundException) {
      const message = (exception.getResponse() as any).message;
      const resp = [{field: message.split(" ")[0], message: message}]
      response.status(HttpStatus.NOT_FOUND).json(ApiResponse.error("Notfound", resp));
      return;
    }
    
    else if(exception instanceof ConflictException){
      const message = (exception.getResponse() as any).message;
      const resp = [{field: message.split(" ")[0], message: message}]
      response.status(HttpStatus.CONFLICT).json(ApiResponse.error("Conflic", resp));
      return;
    }

    else if(exception instanceof UnauthorizedException){
      response.status(HttpStatus.UNAUTHORIZED).json(ApiResponse.error("Unauthorized", [{message: (exception.getResponse() as any).message }]))
    }

    else {
      response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        message: "INTERNAL SERVER ERROR",
        success: false,
        errors: (exception as any).getResponse()
      })
      return;
    }

  }
}
