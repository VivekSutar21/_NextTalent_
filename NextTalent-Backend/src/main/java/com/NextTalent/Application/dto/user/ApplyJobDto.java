package com.NextTalent.Application.dto.user;

import lombok.Data;

import java.util.UUID;

@Data
public class ApplyJobDto {
    private UUID jobId;
    private String noticePeriod;
    private String availability;
    private String coverLetter;
}
