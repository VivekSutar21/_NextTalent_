package com.NextTalent.Application.dto.job;

import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

@Data
@Builder
public class JobDetailDto {
    private UUID id;
    private String title;
    private String company;
    private String location;
    private String description;
    private String requirements;
    private List<String> requiredSkills;
    private BigDecimal salaryMin;
    private BigDecimal salaryMax;
}
