package com.NextTalent.Application.repository;

import com.NextTalent.Application.entity.ProfileProjects;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface ProfileProjectsRepository extends JpaRepository<ProfileProjects, Long> {

    List<ProfileProjects> findByProfile_Id(UUID profileId);
}
