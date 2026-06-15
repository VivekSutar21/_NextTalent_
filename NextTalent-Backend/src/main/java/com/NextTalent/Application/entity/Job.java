package com.NextTalent.Application.entity;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Entity
@Table(name = "jobs")
@Getter @Setter
public class Job {

    @Id
    private UUID id;

    @ManyToOne
    @JoinColumn(name = "employer_id")
    private User employer;

    private String title;
    private String company;
    private String location;

    @Column(name = "job_type")
    private String jobType;

    @Column(name = "experience_level")
    private String experienceLevel;

    private String description;
    private String requirements;

    @Column(name = "salary_min")
    private BigDecimal salaryMin;

    @Column(name = "salary_max")
    private BigDecimal salaryMax;

    @Column(name = "remote_allowed")
    private boolean remoteAllowed;

    @ElementCollection
    @CollectionTable(
            name = "job_required_skills",
            joinColumns = @JoinColumn(name = "job_id")
    )
    @Column(name = "skill")
    private List<String> requiredSkills;

    private String status;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @PrePersist
    public void prePersist() {
        if (id == null) id = UUID.randomUUID();
        if (createdAt == null) createdAt = LocalDateTime.now();
        if (status == null) status = "ACTIVE";
    }
}
