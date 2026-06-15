package com.NextTalent.Application.repository;

import com.NextTalent.Application.entity.Application;
import com.NextTalent.Application.entity.Job;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface ApplicationRepository extends JpaRepository<Application, UUID> {

    // prevent duplicate apply
    boolean existsByUser_IdAndJob_Id(UUID userId, UUID jobId);

    // recruiter → applicants for a job
    List<Application> findByJob_Id(UUID jobId);

    // candidate → their applications
    List<Application> findByUser_Id(UUID userId);

    // dashboard count
    long countByJob_Id(UUID jobId);
}
