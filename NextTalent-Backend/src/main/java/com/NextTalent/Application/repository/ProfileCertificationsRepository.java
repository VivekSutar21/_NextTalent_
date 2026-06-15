package com.NextTalent.Application.repository;

import com.NextTalent.Application.entity.ProfileCertifications;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface ProfileCertificationsRepository extends JpaRepository<ProfileCertifications, Long> {

    List<ProfileCertifications> findByProfile_Id(UUID profileId);
}
