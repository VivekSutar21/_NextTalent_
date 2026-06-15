package com.NextTalent.Application.service;

import com.NextTalent.Application.dto.user.CandidateProfileCreateDto;

import java.util.UUID;

public interface CandidateService {
    String createOrUpdateProfile(UUID userId, CandidateProfileCreateDto dto);
    CandidateProfileCreateDto getProfile(UUID userId);
}
