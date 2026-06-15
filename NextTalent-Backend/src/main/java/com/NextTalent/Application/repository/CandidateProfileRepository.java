package com.NextTalent.Application.repository;

import com.NextTalent.Application.entity.CandidateProfile;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface CandidateProfileRepository extends JpaRepository<CandidateProfile, UUID> {

    Optional<CandidateProfile> findByUser_Id(UUID userId);

    boolean existsByUser_Id(UUID userId);
}
