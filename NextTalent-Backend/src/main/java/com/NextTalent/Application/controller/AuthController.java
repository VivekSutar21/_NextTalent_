package com.NextTalent.Application.controller;

import com.NextTalent.Application.dto.auth.AuthRequestDto;
import com.NextTalent.Application.dto.auth.AuthResponseDto;
import com.NextTalent.Application.dto.auth.RegisterRequestDto;
import com.NextTalent.Application.dto.common.ApiResponse;
import com.NextTalent.Application.security.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<ApiResponse<String>> register(@RequestBody RegisterRequestDto dto) {
        String result = authService.register(dto);
        return ResponseEntity.ok(ApiResponse.<String>builder()
                .statusCode(200)
                .message("Success")
                .data(result)
                .build());
    }

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<AuthResponseDto>> login(@RequestBody AuthRequestDto dto) {
        AuthResponseDto response = authService.login(dto);
        return ResponseEntity.ok(ApiResponse.<AuthResponseDto>builder()
                .statusCode(200)
                .message("Login successful")
                .data(response)
                .build());
    }
}
