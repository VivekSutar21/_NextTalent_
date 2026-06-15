package com.NextTalent.Application.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.util.List;
import java.util.UUID;

@Entity
@Table(name = "candidate_profile")
@Getter
@Setter
public class CandidateProfile {

    @Id
    private UUID id;

    @OneToOne
    @JoinColumn(name = "user_id")
    private User user;

    private String fullName;
    private String phone;
    private String location;

    private String headline;
    private String summary;

    private int experienceYears;

    private String currentCompany;

    @Column(name = "currentrole")
    private String currentRole;

    @Column(name = "expected_ctc")
    private String expectedCtc;

    @ElementCollection
    @CollectionTable(
            name = "candidate_profile_skills",
            joinColumns = @JoinColumn(name = "candidate_profile_id")
    )
    @Column(name = "skills")
    private List<String> skills;
}
