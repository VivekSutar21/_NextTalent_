package com.NextTalent.Application.dto.application;

import lombok.Builder;
import lombok.Data;

import java.util.UUID;

@Data
@Builder
public class ApplicationListDto {
    private UUID applicationId;
    private String candidateName;
    private String email;
    private String status;
}
