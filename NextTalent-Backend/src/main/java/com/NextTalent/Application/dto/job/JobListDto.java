package com.NextTalent.Application.dto.job;

import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.util.UUID;

@Data
@Builder
public class JobListDto {
    private UUID id;
    private String title;
    private String company;
    private String location;
    private String jobType;
    private String experienceLevel;
}
