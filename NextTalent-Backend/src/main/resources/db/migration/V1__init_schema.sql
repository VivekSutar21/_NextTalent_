-- ============================================================
-- NextTalent initial schema
-- ============================================================

CREATE TABLE users (
    id            UUID PRIMARY KEY,
    email         VARCHAR(255) NOT NULL UNIQUE,
    password      VARCHAR(255) NOT NULL,
    role          VARCHAR(50)  NOT NULL,
    company_name  VARCHAR(255)
);

CREATE TABLE jobs (
    id                UUID PRIMARY KEY,
    employer_id       UUID REFERENCES users(id),
    title             VARCHAR(255),
    company           VARCHAR(255),
    location          VARCHAR(255),
    job_type          VARCHAR(50),
    experience_level  VARCHAR(50),
    description       TEXT,
    requirements      TEXT,
    salary_min        NUMERIC(19,2),
    salary_max        NUMERIC(19,2),
    remote_allowed    BOOLEAN NOT NULL DEFAULT FALSE,
    status            VARCHAR(20),
    created_at        TIMESTAMP
);

CREATE TABLE job_required_skills (
    job_id  UUID NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
    skill   VARCHAR(255)
);

CREATE TABLE applications (
    id            UUID PRIMARY KEY,
    job_id        UUID REFERENCES jobs(id),
    user_id       UUID REFERENCES users(id),
    notice_period VARCHAR(100),
    availability  VARCHAR(100),
    cover_letter  TEXT,
    status        VARCHAR(30),
    created_at    TIMESTAMP,
    CONSTRAINT uq_application_user_job UNIQUE (user_id, job_id)
);

CREATE TABLE candidate_profile (
    id               UUID PRIMARY KEY,
    user_id          UUID REFERENCES users(id) UNIQUE,
    full_name        VARCHAR(255),
    phone            VARCHAR(50),
    location         VARCHAR(255),
    headline         VARCHAR(255),
    summary          TEXT,
    experience_years INTEGER,
    current_company  VARCHAR(255),
    currentrole      VARCHAR(255),
    expected_ctc     VARCHAR(100)
);

CREATE TABLE candidate_profile_skills (
    candidate_profile_id UUID NOT NULL REFERENCES candidate_profile(id) ON DELETE CASCADE,
    skills                VARCHAR(255)
);

CREATE TABLE profile_education (
    id              BIGSERIAL PRIMARY KEY,
    profile_id      UUID REFERENCES candidate_profile(id) ON DELETE CASCADE,
    college         VARCHAR(255),
    degree          VARCHAR(255),
    field_of_study  VARCHAR(255),
    start_year      INTEGER,
    end_year        INTEGER
);

CREATE TABLE profile_experience (
    id          BIGSERIAL PRIMARY KEY,
    profile_id  UUID REFERENCES candidate_profile(id) ON DELETE CASCADE,
    company     VARCHAR(255),
    role        VARCHAR(255),
    description TEXT,
    start_year  INTEGER,
    end_year    INTEGER
);

CREATE TABLE profile_projects (
    id          BIGSERIAL PRIMARY KEY,
    profile_id  UUID REFERENCES candidate_profile(id) ON DELETE CASCADE,
    title       VARCHAR(255),
    description TEXT,
    tech_stack  VARCHAR(500),
    github_link VARCHAR(500)
);

CREATE TABLE profile_certifications (
    id           BIGSERIAL PRIMARY KEY,
    profile_id   UUID REFERENCES candidate_profile(id) ON DELETE CASCADE,
    name         VARCHAR(255),
    organization VARCHAR(255),
    year         INTEGER
);

CREATE INDEX idx_jobs_employer ON jobs(employer_id);
CREATE INDEX idx_jobs_status ON jobs(status);
CREATE INDEX idx_applications_job ON applications(job_id);
CREATE INDEX idx_applications_user ON applications(user_id);
