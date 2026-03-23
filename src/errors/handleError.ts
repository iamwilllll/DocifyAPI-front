type ErrorResponse = {
    message: string;
    status: number;
    code?: string;
};

export function handleError(err: unknown): ErrorResponse {
    const response: ErrorResponse = {
        message: 'Internal Server Error',
        status: 500,
    };

    if (err instanceof Error) {
        response.message = err.message;

        if (err.name === 'ValidationError') {
            response.status = 400;
        }

        if (err.name === 'UnauthorizedError') {
            response.status = 401;
        }

        if (err.name === 'JsonWebTokenError') {
            response.status = 401;
            response.message = 'Invalid token';
        }

        return response;
    }

    if (typeof err === 'object' && err !== null) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const anyErr = err as any;

        return {
            message: anyErr.message || response.message,
            status: anyErr.status || response.status,
            code: anyErr.code,
        };
    }

    if (typeof err === 'string') {
        return {
            message: err,
            status: 500,
        };
    }

    return response;
}
