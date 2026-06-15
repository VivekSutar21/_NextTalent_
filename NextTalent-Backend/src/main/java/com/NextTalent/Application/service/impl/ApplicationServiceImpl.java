package com.NextTalent.Application.service.impl;

import com.NextTalent.Application.dto.application.ApplicationDetailDto;
import com.NextTalent.Application.dto.application.ApplicationListDto;
import com.NextTalent.Application.dto.user.ApplyJobDto;
import com.NextTalent.Application.entity.Application;
import com.NextTalent.Application.entity.Job;
import com.NextTalent.Application.entity.User;
import com.NextTalent.Application.repository.*;
import com.NextTalent.Application.service.ApplicationService;
import com.NextTalent.Application.service.CandidateService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ApplicationServiceImpl implements ApplicationService {

    private final ApplicationRepository applicationRepo;
    private final JobRepository jobRepo;
    private final UserRepository userRepo;
    private final CandidateService candidateService;

    @Override
    public String applyForJob(UUID userId, ApplyJobDto dto) {
        if (applicationRepo.existsByUser_IdAndJob_Id(userId, dto.getJobId())) {
            throw new RuntimeException("Already applied to this job");
        }

        User user = userRepo.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        Job job = jobRepo.findById(dto.getJobId())
                .orElseThrow(() -> new RuntimeException("Job not found"));

        Application app = new Application();
        app.setUser(user);
        app.setJob(job);
        app.setNoticePeriod(dto.getNoticePeriod());
        app.setAvailability(dto.getAvailability());
        app.setCoverLetter(dto.getCoverLetter());

        applicationRepo.save(app);
        return "Application submitted successfully";
    }

    @Override
    public List<ApplicationListDto> getApplicationsForJob(UUID jobId) {
        return applicationRepo.findByJob_Id(jobId).stream().map(a -> ApplicationListDto.builder()
                .applicationId(a.getId())
                .candidateName(a.getUser().getEmail())
                .email(a.getUser().getEmail())
                .status(a.getStatus())
                .build()).collect(Collectors.toList());
    }

    @Override
    public ApplicationDetailDto getApplicationDetail(UUID applicationId) {
        Application app = applicationRepo.findById(applicationId)
                .orElseThrow(() -> new RuntimeException("Application not found"));

        return ApplicationDetailDto.builder()
                .applicationId(app.getId())
                .noticePeriod(app.getNoticePeriod())
                .availability(app.getAvailability())
                .coverLetter(app.getCoverLetter())
                .status(app.getStatus())
                .candidate(candidateService.getProfile(app.getUser().getId()))
                .build();
    }

    @Override
    public List<ApplicationListDto> getMyApplications(UUID userId) {
        return applicationRepo.findByUser_Id(userId).stream().map(a -> ApplicationListDto.builder()
                .applicationId(a.getId())
                .candidateName(a.getJob().getTitle())
                .email(a.getJob().getCompany())
                .status(a.getStatus())
                .build()).collect(Collectors.toList());
    }

    @Override
    public String updateStatus(UUID applicationId, String status) {
        Application app = applicationRepo.findById(applicationId)
                .orElseThrow(() -> new RuntimeException("Application not found"));
        app.setStatus(status);
        applicationRepo.save(app);
        return "Status updated";
    }
}
