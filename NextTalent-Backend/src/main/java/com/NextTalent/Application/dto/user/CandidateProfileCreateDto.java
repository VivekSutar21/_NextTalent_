package com.NextTalent.Application.dto.user;

import lombok.Data;

import java.util.List;

@Data
public class CandidateProfileCreateDto {

    private String fullName;
    private String phone;
    private String location;

    private String headline;
    private String summary;

    private int experienceYears;

    private String currentCompany;
    private String currentRole;
    private String expectedCtc;

    private List<String> skills;

    private List<EducationDto> education;
    private List<ExperienceDto> experience;
    private List<ProjectDto> projects;
    private List<CertificationDto> certifications;
}
