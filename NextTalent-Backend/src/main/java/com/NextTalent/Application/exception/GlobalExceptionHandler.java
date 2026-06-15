package com.NextTalent.Application.exception;

import com.NextTalent.Application.dto.common.ApiResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.core.AuthenticationException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(RuntimeException.class)
    public ResponseEntity<ApiResponse<Object>> handleRuntimeException(RuntimeException ex) {
        HttpStatus status = resolveStatus(ex);
        return ResponseEntity.status(status).body(ApiResponse.builder()
                .statusCode(status.value())
                .message(ex.getMessage())
                .data(null)
                .build());
    }

    @ExceptionHandler(AuthenticationException.class)
    public ResponseEntity<ApiResponse<Object>> handleAuthException(AuthenticationException ex) {
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ApiResponse.builder()
                .statusCode(HttpStatus.UNAUTHORIZED.value())
                .message("Invalid email or password")
                .data(null)
                .build());
    }

    private HttpStatus resolveStatus(RuntimeException ex) {
        if (ex instanceof BadCredentialsException) {
            return HttpStatus.UNAUTHORIZED;
        }
        String message = ex.getMessage() == null ? "" : ex.getMessage().toLowerCase();
        if (message.contains("not found")) {
            return HttpStatus.NOT_FOUND;
        }
        if (message.contains("already") || message.contains("exists")) {
            return HttpStatus.CONFLICT;
        }
        return HttpStatus.BAD_REQUEST;
    }
}
