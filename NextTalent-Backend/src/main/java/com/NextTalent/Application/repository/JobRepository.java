package com.NextTalent.Application.repository;

import com.NextTalent.Application.entity.Job;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface JobRepository extends JpaRepository<Job, UUID> {

    // recruiter → their jobs
    List<Job> findByEmployer_Id(UUID employerId);

    // public jobs
    List<Job> findByStatus(String status);
}
