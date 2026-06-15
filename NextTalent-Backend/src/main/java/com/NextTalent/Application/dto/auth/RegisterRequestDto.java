package com.NextTalent.Application.dto.auth;

import lombok.Data;

@Data
public class RegisterRequestDto {
    private String email;
    private String password;
    private String role; // CANDIDATE / RECRUITER
    private String companyName;
}
