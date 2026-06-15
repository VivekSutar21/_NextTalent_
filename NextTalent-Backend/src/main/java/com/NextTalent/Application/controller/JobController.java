package com.NextTalent.Application.controller;

import com.NextTalent.Application.config.SecurityUtils;
import com.NextTalent.Application.dto.common.ApiResponse;
import com.NextTalent.Application.dto.job.JobCreateDto;
import com.NextTalent.Application.dto.job.JobDetailDto;
import com.NextTalent.Application.dto.job.JobListDto;
import com.NextTalent.Application.service.JobService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/jobs")
@RequiredArgsConstructor
public class JobController {

    private final JobService jobService;
    private final SecurityUtils securityUtils;

    @GetMapping
    public ResponseEntity<ApiResponse<List<JobListDto>>> getAllJobs() {
        return ResponseEntity.ok(ApiResponse.<List<JobListDto>>builder()
                .statusCode(200).message("Success")
                .data(jobService.getAllActiveJobs()).build());
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<JobDetailDto>> getJob(@PathVariable UUID id) {
        return ResponseEntity.ok(ApiResponse.<JobDetailDto>builder()
                .statusCode(200).message("Success")
                .data(jobService.getJobById(id)).build());
    }

    @PostMapping
    public ResponseEntity<ApiResponse<String>> createJob(@RequestBody JobCreateDto dto) {
        UUID employerId = securityUtils.getCurrentUserId();
        String result = jobService.createJob(employerId, dto);
        return ResponseEntity.ok(ApiResponse.<String>builder()
                .statusCode(200).message("Success").data(result).build());
    }

    @GetMapping("/my")
    public ResponseEntity<ApiResponse<List<JobListDto>>> myJobs() {
        UUID employerId = securityUtils.getCurrentUserId();
        return ResponseEntity.ok(ApiResponse.<List<JobListDto>>builder()
                .statusCode(200).message("Success")
                .data(jobService.getJobsByEmployer(employerId)).build());
    }
}
