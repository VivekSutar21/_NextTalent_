package com.NextTalent.Application.repository;

import com.NextTalent.Application.entity.ProfileExperience;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface ProfileExperienceRepository extends JpaRepository<ProfileExperience, Long> {

    List<ProfileExperience> findByProfile_Id(UUID profileId);
}
