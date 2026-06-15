package com.NextTalent.Application.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "profile_projects")
@Getter @Setter
public class ProfileProjects {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "profile_id")
    private CandidateProfile profile;

    private String title;
    private String description;

    @Column(name = "tech_stack")
    private String techStack; // stored as comma-separated string

    @Column(name = "github_link")
    private String githubLink;
}
