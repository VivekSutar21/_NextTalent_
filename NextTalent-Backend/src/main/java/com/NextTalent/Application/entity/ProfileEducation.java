package com.NextTalent.Application.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "profile_education")
@Getter
@Setter
public class ProfileEducation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "profile_id")
    private CandidateProfile profile;

    private String college;
    private String degree;
    private String fieldOfStudy;

    private int startYear;
    private int endYear;
}