package com.NextTalent.Application.controller;

import com.NextTalent.Application.config.SecurityUtils;
import com.NextTalent.Application.dto.application.ApplicationDetailDto;
import com.NextTalent.Application.dto.application.ApplicationListDto;
import com.NextTalent.Application.dto.common.ApiResponse;
import com.NextTalent.Application.dto.recruiter.RecruiterDashboard;
import com.NextTalent.Application.repository.ApplicationRepository;
import com.NextTalent.Application.repository.JobRepository;
import com.NextTalent.Application.service.ApplicationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/recruiter")
@RequiredArgsConstructor
public class RecruiterController {

    private final ApplicationService applicationService;
    private final ApplicationRepository applicationRepository;
    private final JobRepository jobRepository;
    private final SecurityUtils securityUtils;

    @GetMapping("/dashboard")
    public ResponseEntity<ApiResponse<List<RecruiterDashboard>>> dashboard() {
        UUID employerId = securityUtils.getCurrentUserId();
        List<RecruiterDashboard> dashboard = jobRepository.findByEmployer_Id(employerId)
                .stream().map(job -> RecruiterDashboard.builder()
                        .jobId(job.getId())
                        .jobTitle(job.getTitle())
                        .totalApplications((int) applicationRepository.countByJob_Id(job.getId()))
                        .build())
                .collect(Collectors.toList());

        return ResponseEntity.ok(ApiResponse.<List<RecruiterDashboard>>builder()
                .statusCode(200).message("Success").data(dashboard).build());
    }

    @GetMapping("/jobs/{jobId}/applications")
    public ResponseEntity<ApiResponse<List<ApplicationListDto>>> getApplications(@PathVariable UUID jobId) {
        return ResponseEntity.ok(ApiResponse.<List<ApplicationListDto>>builder()
                .statusCode(200).message("Success")
                .data(applicationService.getApplicationsForJob(jobId)).build());
    }

    @GetMapping("/applications/{applicationId}")
    public ResponseEntity<ApiResponse<ApplicationDetailDto>> getDetail(@PathVariable UUID applicationId) {
        return ResponseEntity.ok(ApiResponse.<ApplicationDetailDto>builder()
                .statusCode(200).message("Success")
                .data(applicationService.getApplicationDetail(applicationId)).build());
    }

    @PatchMapping("/applications/{applicationId}/status")
    public ResponseEntity<ApiResponse<String>> updateStatus(
            @PathVariable UUID applicationId,
            @RequestParam String status) {
        return ResponseEntity.ok(ApiResponse.<String>builder()
                .statusCode(200).message("Success")
                .data(applicationService.updateStatus(applicationId, status)).build());
    }
}
