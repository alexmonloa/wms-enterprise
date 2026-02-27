package com.wms.exception;

import java.time.LocalDateTime;

public record ApiErrorResponse(
        int statusCode,
        String error,
        String message,
        LocalDateTime timestamp
) {}
