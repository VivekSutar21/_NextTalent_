package com.NextTalent.Application.dto.user;

import lombok.Data;

@Data
public class ExperienceDto {
    private String company;
    private String role;
    private String description;
    private int startYear;
    private int endYear;
}
