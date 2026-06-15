package com.NextTalent.Application.dto.user;

import lombok.Data;

@Data
public class EducationDto {
    private String college;
    private String degree;
    private String fieldOfStudy;
    private int startYear;
    private int endYear;
}
