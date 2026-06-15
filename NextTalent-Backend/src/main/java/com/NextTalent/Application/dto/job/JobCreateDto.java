package com.NextTalent.Application.dto.job;

import lombok.Data;

import java.math.BigDecimal;
import java.util.List;

@Data
public class JobCreateDto {
    private String title;
    private String location;
    private String jobType;
    private String experienceLevel;
    private String description;
    private String requirements;
    private List<String> requiredSkills;
    private BigDecimal salaryMin;
    private BigDecimal salaryMax;
    private boolean remoteAllowed;
}