package com.NextTalent.Application.controller;

import com.NextTalent.Application.config.SecurityUtils;
import com.NextTalent.Application.dto.common.ApiResponse;
import com.NextTalent.Application.dto.user.ApplyJobDto;
import com.NextTalent.Application.dto.user.CandidateProfileCreateDto;
import com.NextTalent.Application.service.ApplicationService;
import com.NextTalent.Application.service.CandidateService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/candidate")
@RequiredArgsConstructor
public class CandidateController {

    private final CandidateService candidateService;
    private final ApplicationService applicationService;
    private final SecurityUtils securityUtils;

    @PostMapping("/profile")
    public ResponseEntity<ApiResponse<String>> saveProfile(@RequestBody CandidateProfileCreateDto dto) {
        UUID userId = securityUtils.getCurrentUserId();
        String result = candidateService.createOrUpdateProfile(userId, dto);
        return ResponseEntity.ok(ApiResponse.<String>builder()
                .statusCode(200).message("Success").data(result).build());
    }

    @GetMapping("/profile")
    public ResponseEntity<ApiResponse<CandidateProfileCreateDto>> getProfile() {
        UUID userId = securityUtils.getCurrentUserId();
        return ResponseEntity.ok(ApiResponse.<CandidateProfileCreateDto>builder()
                .statusCode(200).message("Success")
                .data(candidateService.getProfile(userId)).build());
    }

    @PostMapping("/apply")
    public ResponseEntity<ApiResponse<String>> apply(@RequestBody ApplyJobDto dto) {
        UUID userId = securityUtils.getCurrentUserId();
        String result = applicationService.applyForJob(userId, dto);
        return ResponseEntity.ok(ApiResponse.<String>builder()
                .statusCode(200).message("Success").data(result).build());
    }

    @GetMapping("/applications")
    public ResponseEntity<ApiResponse<?>> myApplications() {
        UUID userId = securityUtils.getCurrentUserId();
        return ResponseEntity.ok(ApiResponse.builder()
                .statusCode(200).message("Success")
                .data(applicationService.getMyApplications(userId)).build());
    }
}
