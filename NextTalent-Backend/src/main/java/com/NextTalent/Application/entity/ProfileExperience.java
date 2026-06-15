package com.NextTalent.Application.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "profile_experience")
@Getter @Setter
public class ProfileExperience {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "profile_id")
    private CandidateProfile profile;

    private String company;
    private String role;
    private String description;

    private int startYear;
    private int endYear;
}
