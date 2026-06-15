package com.NextTalent.Application.security;

import com.NextTalent.Application.dto.auth.AuthRequestDto;
import com.NextTalent.Application.dto.auth.AuthResponseDto;
import com.NextTalent.Application.dto.auth.RegisterRequestDto;
import com.NextTalent.Application.entity.User;
import com.NextTalent.Application.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;

    public String register(RegisterRequestDto dto) {
        if (userRepository.existsByEmail(dto.getEmail())) {
            throw new RuntimeException("User already exists");
        }

        User user = User.builder()
                .id(UUID.randomUUID())
                .email(dto.getEmail())
                .password(passwordEncoder.encode(dto.getPassword()))
                .role(dto.getRole())
                .companyName(dto.getCompanyName())
                .build();

        userRepository.save(user);
        return "User Registered Successfully";
    }

    public AuthResponseDto login(AuthRequestDto dto) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(dto.getEmail(), dto.getPassword())
        );

        User user = userRepository.findByEmail(dto.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        String token = jwtService.generateToken(user.getEmail(), user.getRole());

        return AuthResponseDto.builder()
                .token(token)
                .role(user.getRole())
                .build();
    }
}
