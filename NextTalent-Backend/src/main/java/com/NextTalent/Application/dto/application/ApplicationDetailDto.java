package com.NextTalent.Application.dto.application;

import com.NextTalent.Application.dto.user.*;
import lombok.Builder;
import lombok.Data;

import java.util.List;
import java.util.UUID;

@Data
@Builder
public class ApplicationDetailDto {

    private UUID applicationId;

    private String noticePeriod;
    private String availability;
    private String coverLetter;
    private String status;

    private CandidateProfileCreateDto candidate;
}
