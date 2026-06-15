package com.NextTalent.Application.service;

import com.NextTalent.Application.dto.application.ApplicationDetailDto;
import com.NextTalent.Application.dto.application.ApplicationListDto;
import com.NextTalent.Application.dto.user.ApplyJobDto;

import java.util.List;
import java.util.UUID;

public interface ApplicationService {
    String applyForJob(UUID userId, ApplyJobDto dto);
    List<ApplicationListDto> getApplicationsForJob(UUID jobId);
    ApplicationDetailDto getApplicationDetail(UUID applicationId);
    List<ApplicationListDto> getMyApplications(UUID userId);
    String updateStatus(UUID applicationId, String status);
}
