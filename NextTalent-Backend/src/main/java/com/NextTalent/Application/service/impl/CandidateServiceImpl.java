package com.NextTalent.Application.service.impl;

import com.NextTalent.Application.dto.user.*;
import com.NextTalent.Application.entity.*;
import com.NextTalent.Application.repository.*;
import com.NextTalent.Application.service.CandidateService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CandidateServiceImpl implements CandidateService {

    private final CandidateProfileRepository profileRepo;
    private final UserRepository userRepo;
    private final ProfileEducationRepository educationRepo;
    private final ProfileExperienceRepository experienceRepo;
    private final ProfileProjectsRepository projectsRepo;
    private final ProfileCertificationsRepository certificationsRepo;

    @Override
    @Transactional
    public String createOrUpdateProfile(UUID userId, CandidateProfileCreateDto dto) {
        User user = userRepo.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        CandidateProfile profile = profileRepo.findByUser_Id(userId)
                .orElse(new CandidateProfile());

        if (profile.getId() == null) profile.setId(UUID.randomUUID());

        profile.setUser(user);
        profile.setFullName(dto.getFullName());
        profile.setPhone(dto.getPhone());
        profile.setLocation(dto.getLocation());
        profile.setHeadline(dto.getHeadline());
        profile.setSummary(dto.getSummary());
        profile.setExperienceYears(dto.getExperienceYears());
        profile.setCurrentCompany(dto.getCurrentCompany());
        profile.setCurrentRole(dto.getCurrentRole());
        profile.setExpectedCtc(dto.getExpectedCtc());
        profile.setSkills(dto.getSkills());

        profileRepo.save(profile);

        // Education
        if (dto.getEducation() != null) {
            educationRepo.deleteAll(educationRepo.findByProfile_Id(profile.getId()));
            for (EducationDto e : dto.getEducation()) {
                ProfileEducation ed = new ProfileEducation();
                ed.setProfile(profile);
                ed.setCollege(e.getCollege());
                ed.setDegree(e.getDegree());
                ed.setFieldOfStudy(e.getFieldOfStudy());
                ed.setStartYear(e.getStartYear());
                ed.setEndYear(e.getEndYear());
                educationRepo.save(ed);
            }
        }

        // Experience
        if (dto.getExperience() != null) {
            experienceRepo.deleteAll(experienceRepo.findByProfile_Id(profile.getId()));
            for (ExperienceDto ex : dto.getExperience()) {
                ProfileExperience exp = new ProfileExperience();
                exp.setProfile(profile);
                exp.setCompany(ex.getCompany());
                exp.setRole(ex.getRole());
                exp.setDescription(ex.getDescription());
                exp.setStartYear(ex.getStartYear());
                exp.setEndYear(ex.getEndYear());
                experienceRepo.save(exp);
            }
        }

        // Projects
        if (dto.getProjects() != null) {
            projectsRepo.deleteAll(projectsRepo.findByProfile_Id(profile.getId()));
            for (ProjectDto p : dto.getProjects()) {
                ProfileProjects proj = new ProfileProjects();
                proj.setProfile(profile);
                proj.setTitle(p.getTitle());
                proj.setDescription(p.getDescription());
                proj.setTechStack(p.getTechStack() != null ? String.join(",", p.getTechStack()) : null);
                proj.setGithubLink(p.getGithubLink());
                projectsRepo.save(proj);
            }
        }

        // Certifications
        if (dto.getCertifications() != null) {
            certificationsRepo.deleteAll(certificationsRepo.findByProfile_Id(profile.getId()));
            for (CertificationDto c : dto.getCertifications()) {
                ProfileCertifications cert = new ProfileCertifications();
                cert.setProfile(profile);
                cert.setName(c.getName());
                cert.setOrganization(c.getOrganization());
                cert.setYear(c.getYear());
                certificationsRepo.save(cert);
            }
        }

        return "Profile saved successfully";
    }

    @Override
    public CandidateProfileCreateDto getProfile(UUID userId) {
        CandidateProfile profile = profileRepo.findByUser_Id(userId).orElse(null);

        if (profile == null) {
            return new CandidateProfileCreateDto();
        }

        CandidateProfileCreateDto dto = new CandidateProfileCreateDto();
        dto.setFullName(profile.getFullName());
        dto.setPhone(profile.getPhone());
        dto.setLocation(profile.getLocation());
        dto.setHeadline(profile.getHeadline());
        dto.setSummary(profile.getSummary());
        dto.setExperienceYears(profile.getExperienceYears());
        dto.setCurrentCompany(profile.getCurrentCompany());
        dto.setCurrentRole(profile.getCurrentRole());
        dto.setExpectedCtc(profile.getExpectedCtc());
        dto.setSkills(profile.getSkills());

        dto.setEducation(educationRepo.findByProfile_Id(profile.getId()).stream().map(e -> {
            EducationDto ed = new EducationDto();
            ed.setCollege(e.getCollege());
            ed.setDegree(e.getDegree());
            ed.setFieldOfStudy(e.getFieldOfStudy());
            ed.setStartYear(e.getStartYear());
            ed.setEndYear(e.getEndYear());
            return ed;
        }).collect(Collectors.toList()));

        dto.setExperience(experienceRepo.findByProfile_Id(profile.getId()).stream().map(e -> {
            ExperienceDto ex = new ExperienceDto();
            ex.setCompany(e.getCompany());
            ex.setRole(e.getRole());
            ex.setDescription(e.getDescription());
            ex.setStartYear(e.getStartYear());
            ex.setEndYear(e.getEndYear());
            return ex;
        }).collect(Collectors.toList()));

        dto.setProjects(projectsRepo.findByProfile_Id(profile.getId()).stream().map(p -> {
            ProjectDto proj = new ProjectDto();
            proj.setTitle(p.getTitle());
            proj.setDescription(p.getDescription());
            proj.setTechStack(p.getTechStack() != null ? List.of(p.getTechStack().split(",")) : List.of());
            proj.setGithubLink(p.getGithubLink());
            return proj;
        }).collect(Collectors.toList()));

        dto.setCertifications(certificationsRepo.findByProfile_Id(profile.getId()).stream().map(c -> {
            CertificationDto cert = new CertificationDto();
            cert.setName(c.getName());
            cert.setOrganization(c.getOrganization());
            cert.setYear(c.getYear());
            return cert;
        }).collect(Collectors.toList()));

        return dto;
    }
}
