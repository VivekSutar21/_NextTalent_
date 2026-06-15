package com.NextTalent.Application.dto.recruiter;

import lombok.Builder;
import lombok.Data;

import java.util.UUID;

@Data
@Builder
public class RecruiterDashboard {

    private UUID jobId;
    private String jobTitle;

    private int totalApplications;
}
