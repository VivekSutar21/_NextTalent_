package com.NextTalent.Application.service.impl;

import com.NextTalent.Application.dto.job.JobCreateDto;
import com.NextTalent.Application.dto.job.JobDetailDto;
import com.NextTalent.Application.dto.job.JobListDto;
import com.NextTalent.Application.entity.Job;
import com.NextTalent.Application.entity.User;
import com.NextTalent.Application.repository.JobRepository;
import com.NextTalent.Application.repository.UserRepository;
import com.NextTalent.Application.service.JobService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class JobServiceImpl implements JobService {

    private final JobRepository jobRepo;
    private final UserRepository userRepo;

    @Override
    public String createJob(UUID employerId, JobCreateDto dto) {
        User employer = userRepo.findById(employerId)
                .orElseThrow(() -> new RuntimeException("Employer not found"));

        Job job = new Job();
        job.setEmployer(employer);
        job.setTitle(dto.getTitle());
        job.setCompany(employer.getCompanyName());
        job.setLocation(dto.getLocation());
        job.setJobType(dto.getJobType());
        job.setExperienceLevel(dto.getExperienceLevel());
        job.setDescription(dto.getDescription());
        job.setRequirements(dto.getRequirements());
        job.setSalaryMin(dto.getSalaryMin());
        job.setSalaryMax(dto.getSalaryMax());
        job.setRemoteAllowed(dto.isRemoteAllowed());
        job.setRequiredSkills(dto.getRequiredSkills());

        jobRepo.save(job);
        return "Job posted successfully";
    }

    @Override
    public List<JobListDto> getAllActiveJobs() {
        return jobRepo.findByStatus("ACTIVE").stream().map(j -> JobListDto.builder()
                .id(j.getId())
                .title(j.getTitle())
                .company(j.getCompany())
                .location(j.getLocation())
                .jobType(j.getJobType())
                .experienceLevel(j.getExperienceLevel())
                .build()).collect(Collectors.toList());
    }

    @Override
    public JobDetailDto getJobById(UUID jobId) {
        Job job = jobRepo.findById(jobId)
                .orElseThrow(() -> new RuntimeException("Job not found"));
        return JobDetailDto.builder()
                .id(job.getId())
                .title(job.getTitle())
                .company(job.getCompany())
                .location(job.getLocation())
                .description(job.getDescription())
                .requirements(job.getRequirements())
                .requiredSkills(job.getRequiredSkills())
                .salaryMin(job.getSalaryMin())
                .salaryMax(job.getSalaryMax())
                .build();
    }

    @Override
    public List<JobListDto> getJobsByEmployer(UUID employerId) {
        return jobRepo.findByEmployer_Id(employerId).stream().map(j -> JobListDto.builder()
                .id(j.getId())
                .title(j.getTitle())
                .company(j.getCompany())
                .location(j.getLocation())
                .jobType(j.getJobType())
                .experienceLevel(j.getExperienceLevel())
                .build()).collect(Collectors.toList());
    }
}
