import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus } from "@nestjs/common";

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter{
    catch(exception: any, host: ArgumentsHost) {
        const status = exception instanceof HttpException ? exception.getStatus() : HttpStatus.INTERNAL_SERVER_ERROR;

        const ctx = host.switchToHttp();
        const response = ctx.getResponse();

        response.status(status).json({
            statusCode: status,
            message: status === 500 ? 'Erro interno do servidor' : (exception as HttpException).message
        });

        
    }
}