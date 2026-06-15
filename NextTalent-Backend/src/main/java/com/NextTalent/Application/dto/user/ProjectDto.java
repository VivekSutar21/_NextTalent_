package com.NextTalent.Application.dto.user;

import lombok.Data;

import java.util.List;

@Data
public class ProjectDto {
    private String title;
    private String description;
    private List<String> techStack;
    private String githubLink;
}
