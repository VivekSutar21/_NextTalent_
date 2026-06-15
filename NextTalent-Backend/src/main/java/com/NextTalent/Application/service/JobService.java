package com.NextTalent.Application.service;

import com.NextTalent.Application.dto.job.JobCreateDto;
import com.NextTalent.Application.dto.job.JobDetailDto;
import com.NextTalent.Application.dto.job.JobListDto;

import java.util.List;
import java.util.UUID;

public interface JobService {
    String createJob(UUID employerId, JobCreateDto dto);
    List<JobListDto> getAllActiveJobs();
    JobDetailDto getJobById(UUID jobId);
    List<JobListDto> getJobsByEmployer(UUID employerId);
}
