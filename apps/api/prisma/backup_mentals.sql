--
-- PostgreSQL database dump
--

\restrict Y5eiM1RaHIDIJZSwZr9D1pzjNZnEgczrDhN0Nw1ybMCLJexCpKKcgXY53cvy3WC

-- Dumped from database version 18.6
-- Dumped by pg_dump version 18.6

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

ALTER TABLE IF EXISTS ONLY public."User" DROP CONSTRAINT IF EXISTS "User_schoolId_fkey";
ALTER TABLE IF EXISTS ONLY public."SafetyEvent" DROP CONSTRAINT IF EXISTS "SafetyEvent_userId_fkey";
ALTER TABLE IF EXISTS ONLY public."SafetyEvent" DROP CONSTRAINT IF EXISTS "SafetyEvent_schoolId_fkey";
ALTER TABLE IF EXISTS ONLY public."RefreshToken" DROP CONSTRAINT IF EXISTS "RefreshToken_userId_fkey";
ALTER TABLE IF EXISTS ONLY public."Notification" DROP CONSTRAINT IF EXISTS "Notification_schoolId_fkey";
ALTER TABLE IF EXISTS ONLY public."Notification" DROP CONSTRAINT IF EXISTS "Notification_recipientId_fkey";
ALTER TABLE IF EXISTS ONLY public."KnowledgeArticle" DROP CONSTRAINT IF EXISTS "KnowledgeArticle_schoolId_fkey";
ALTER TABLE IF EXISTS ONLY public."KnowledgeArticle" DROP CONSTRAINT IF EXISTS "KnowledgeArticle_authorId_fkey";
ALTER TABLE IF EXISTS ONLY public."KnowledgeArticle" DROP CONSTRAINT IF EXISTS "KnowledgeArticle_approverId_fkey";
ALTER TABLE IF EXISTS ONLY public."CounselorAvailability" DROP CONSTRAINT IF EXISTS "CounselorAvailability_schoolId_fkey";
ALTER TABLE IF EXISTS ONLY public."CounselorAvailability" DROP CONSTRAINT IF EXISTS "CounselorAvailability_counselorId_fkey";
ALTER TABLE IF EXISTS ONLY public."AuditEvent" DROP CONSTRAINT IF EXISTS "AuditEvent_schoolId_fkey";
ALTER TABLE IF EXISTS ONLY public."AuditEvent" DROP CONSTRAINT IF EXISTS "AuditEvent_actorId_fkey";
ALTER TABLE IF EXISTS ONLY public."AssessmentVersion" DROP CONSTRAINT IF EXISTS "AssessmentVersion_definitionId_fkey";
ALTER TABLE IF EXISTS ONLY public."AssessmentSession" DROP CONSTRAINT IF EXISTS "AssessmentSession_versionId_fkey";
ALTER TABLE IF EXISTS ONLY public."AssessmentSession" DROP CONSTRAINT IF EXISTS "AssessmentSession_studentId_fkey";
ALTER TABLE IF EXISTS ONLY public."AssessmentSession" DROP CONSTRAINT IF EXISTS "AssessmentSession_schoolId_fkey";
ALTER TABLE IF EXISTS ONLY public."AssessmentResult" DROP CONSTRAINT IF EXISTS "AssessmentResult_sessionId_fkey";
ALTER TABLE IF EXISTS ONLY public."AssessmentQuestion" DROP CONSTRAINT IF EXISTS "AssessmentQuestion_versionId_fkey";
ALTER TABLE IF EXISTS ONLY public."AssessmentOption" DROP CONSTRAINT IF EXISTS "AssessmentOption_questionId_fkey";
ALTER TABLE IF EXISTS ONLY public."AssessmentDefinition" DROP CONSTRAINT IF EXISTS "AssessmentDefinition_schoolId_fkey";
ALTER TABLE IF EXISTS ONLY public."AssessmentAnswer" DROP CONSTRAINT IF EXISTS "AssessmentAnswer_sessionId_fkey";
ALTER TABLE IF EXISTS ONLY public."AssessmentAnswer" DROP CONSTRAINT IF EXISTS "AssessmentAnswer_questionId_fkey";
ALTER TABLE IF EXISTS ONLY public."AssessmentAnswer" DROP CONSTRAINT IF EXISTS "AssessmentAnswer_optionId_fkey";
ALTER TABLE IF EXISTS ONLY public."Appointment" DROP CONSTRAINT IF EXISTS "Appointment_studentId_fkey";
ALTER TABLE IF EXISTS ONLY public."Appointment" DROP CONSTRAINT IF EXISTS "Appointment_schoolId_fkey";
ALTER TABLE IF EXISTS ONLY public."Appointment" DROP CONSTRAINT IF EXISTS "Appointment_counselorId_fkey";
ALTER TABLE IF EXISTS ONLY public."Appointment" DROP CONSTRAINT IF EXISTS "Appointment_availabilityId_fkey";
ALTER TABLE IF EXISTS ONLY public."AppointmentEvent" DROP CONSTRAINT IF EXISTS "AppointmentEvent_appointmentId_fkey";
DROP INDEX IF EXISTS public."User_schoolId_username_key";
DROP INDEX IF EXISTS public."User_schoolId_role_idx";
DROP INDEX IF EXISTS public."School_code_key";
DROP INDEX IF EXISTS public."SafetyEvent_schoolId_createdAt_idx";
DROP INDEX IF EXISTS public."RefreshToken_userId_idx";
DROP INDEX IF EXISTS public."RefreshToken_tokenHash_key";
DROP INDEX IF EXISTS public."Notification_schoolId_recipientId_idx";
DROP INDEX IF EXISTS public."KnowledgeArticle_schoolId_status_category_idx";
DROP INDEX IF EXISTS public."KnowledgeArticle_schoolId_slug_key";
DROP INDEX IF EXISTS public."CounselorAvailability_schoolId_startAt_isBooked_idx";
DROP INDEX IF EXISTS public."AuditEvent_schoolId_createdAt_idx";
DROP INDEX IF EXISTS public."AssessmentVersion_definitionId_versionNumber_key";
DROP INDEX IF EXISTS public."AssessmentSession_schoolId_studentId_idx";
DROP INDEX IF EXISTS public."AssessmentResult_sessionId_key";
DROP INDEX IF EXISTS public."AssessmentQuestion_versionId_orderIndex_idx";
DROP INDEX IF EXISTS public."AssessmentDefinition_schoolId_code_key";
DROP INDEX IF EXISTS public."AssessmentAnswer_sessionId_questionId_key";
DROP INDEX IF EXISTS public."Appointment_schoolId_studentId_idx";
DROP INDEX IF EXISTS public."Appointment_schoolId_counselorId_idx";
DROP INDEX IF EXISTS public."Appointment_availabilityId_key";
ALTER TABLE IF EXISTS ONLY public._prisma_migrations DROP CONSTRAINT IF EXISTS _prisma_migrations_pkey;
ALTER TABLE IF EXISTS ONLY public."User" DROP CONSTRAINT IF EXISTS "User_pkey";
ALTER TABLE IF EXISTS ONLY public."School" DROP CONSTRAINT IF EXISTS "School_pkey";
ALTER TABLE IF EXISTS ONLY public."SafetyEvent" DROP CONSTRAINT IF EXISTS "SafetyEvent_pkey";
ALTER TABLE IF EXISTS ONLY public."RefreshToken" DROP CONSTRAINT IF EXISTS "RefreshToken_pkey";
ALTER TABLE IF EXISTS ONLY public."Notification" DROP CONSTRAINT IF EXISTS "Notification_pkey";
ALTER TABLE IF EXISTS ONLY public."KnowledgeArticle" DROP CONSTRAINT IF EXISTS "KnowledgeArticle_pkey";
ALTER TABLE IF EXISTS ONLY public."CounselorAvailability" DROP CONSTRAINT IF EXISTS "CounselorAvailability_pkey";
ALTER TABLE IF EXISTS ONLY public."AuditEvent" DROP CONSTRAINT IF EXISTS "AuditEvent_pkey";
ALTER TABLE IF EXISTS ONLY public."AssessmentVersion" DROP CONSTRAINT IF EXISTS "AssessmentVersion_pkey";
ALTER TABLE IF EXISTS ONLY public."AssessmentSession" DROP CONSTRAINT IF EXISTS "AssessmentSession_pkey";
ALTER TABLE IF EXISTS ONLY public."AssessmentResult" DROP CONSTRAINT IF EXISTS "AssessmentResult_pkey";
ALTER TABLE IF EXISTS ONLY public."AssessmentQuestion" DROP CONSTRAINT IF EXISTS "AssessmentQuestion_pkey";
ALTER TABLE IF EXISTS ONLY public."AssessmentOption" DROP CONSTRAINT IF EXISTS "AssessmentOption_pkey";
ALTER TABLE IF EXISTS ONLY public."AssessmentDefinition" DROP CONSTRAINT IF EXISTS "AssessmentDefinition_pkey";
ALTER TABLE IF EXISTS ONLY public."AssessmentAnswer" DROP CONSTRAINT IF EXISTS "AssessmentAnswer_pkey";
ALTER TABLE IF EXISTS ONLY public."Appointment" DROP CONSTRAINT IF EXISTS "Appointment_pkey";
ALTER TABLE IF EXISTS ONLY public."AppointmentEvent" DROP CONSTRAINT IF EXISTS "AppointmentEvent_pkey";
DROP TABLE IF EXISTS public._prisma_migrations;
DROP TABLE IF EXISTS public."User";
DROP TABLE IF EXISTS public."School";
DROP TABLE IF EXISTS public."SafetyEvent";
DROP TABLE IF EXISTS public."RefreshToken";
DROP TABLE IF EXISTS public."Notification";
DROP TABLE IF EXISTS public."KnowledgeArticle";
DROP TABLE IF EXISTS public."CounselorAvailability";
DROP TABLE IF EXISTS public."AuditEvent";
DROP TABLE IF EXISTS public."AssessmentVersion";
DROP TABLE IF EXISTS public."AssessmentSession";
DROP TABLE IF EXISTS public."AssessmentResult";
DROP TABLE IF EXISTS public."AssessmentQuestion";
DROP TABLE IF EXISTS public."AssessmentOption";
DROP TABLE IF EXISTS public."AssessmentDefinition";
DROP TABLE IF EXISTS public."AssessmentAnswer";
DROP TABLE IF EXISTS public."AppointmentEvent";
DROP TABLE IF EXISTS public."Appointment";
DROP TYPE IF EXISTS public."UserStatus";
DROP TYPE IF EXISTS public."SchoolStatus";
DROP TYPE IF EXISTS public."SafetyState";
DROP TYPE IF EXISTS public."Role";
DROP TYPE IF EXISTS public."KnowledgeStatus";
DROP TYPE IF EXISTS public."AppointmentStatus";
--
-- Name: AppointmentStatus; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public."AppointmentStatus" AS ENUM (
    'PENDING',
    'CONFIRMED',
    'RESCHEDULED',
    'COMPLETED',
    'CANCELLED'
);


--
-- Name: KnowledgeStatus; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public."KnowledgeStatus" AS ENUM (
    'DRAFT',
    'REVIEW',
    'APPROVED',
    'PUBLISHED'
);


--
-- Name: Role; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public."Role" AS ENUM (
    'STUDENT',
    'TEACHER',
    'COUNSELOR',
    'PRINCIPAL',
    'ADMIN'
);


--
-- Name: SafetyState; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public."SafetyState" AS ENUM (
    'NORMAL',
    'NEEDS_SUPPORT',
    'URGENT'
);


--
-- Name: SchoolStatus; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public."SchoolStatus" AS ENUM (
    'ACTIVE',
    'INACTIVE'
);


--
-- Name: UserStatus; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public."UserStatus" AS ENUM (
    'ACTIVE',
    'SUSPENDED'
);


SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: Appointment; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."Appointment" (
    id text NOT NULL,
    "schoolId" text NOT NULL,
    "studentId" text NOT NULL,
    "counselorId" text NOT NULL,
    "availabilityId" text NOT NULL,
    status public."AppointmentStatus" DEFAULT 'PENDING'::public."AppointmentStatus" NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


--
-- Name: AppointmentEvent; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."AppointmentEvent" (
    id text NOT NULL,
    "appointmentId" text NOT NULL,
    "actorId" text NOT NULL,
    "fromStatus" public."AppointmentStatus",
    "toStatus" public."AppointmentStatus" NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: AssessmentAnswer; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."AssessmentAnswer" (
    id text NOT NULL,
    "sessionId" text NOT NULL,
    "questionId" text NOT NULL,
    "optionId" text NOT NULL
);


--
-- Name: AssessmentDefinition; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."AssessmentDefinition" (
    id text NOT NULL,
    "schoolId" text NOT NULL,
    code text NOT NULL,
    title text NOT NULL,
    description text NOT NULL,
    "isActive" boolean DEFAULT true NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: AssessmentOption; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."AssessmentOption" (
    id text NOT NULL,
    "questionId" text NOT NULL,
    label text NOT NULL,
    score integer NOT NULL,
    "orderIndex" integer NOT NULL
);


--
-- Name: AssessmentQuestion; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."AssessmentQuestion" (
    id text NOT NULL,
    "versionId" text NOT NULL,
    "orderIndex" integer NOT NULL,
    prompt text NOT NULL,
    "isHighRisk" boolean DEFAULT false NOT NULL
);


--
-- Name: AssessmentResult; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."AssessmentResult" (
    id text NOT NULL,
    "sessionId" text NOT NULL,
    "totalScore" integer NOT NULL,
    "highRiskFlag" boolean DEFAULT false NOT NULL,
    recommendation text NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: AssessmentSession; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."AssessmentSession" (
    id text NOT NULL,
    "schoolId" text NOT NULL,
    "studentId" text NOT NULL,
    "versionId" text NOT NULL,
    "submittedAt" timestamp(3) without time zone,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: AssessmentVersion; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."AssessmentVersion" (
    id text NOT NULL,
    "definitionId" text NOT NULL,
    "versionNumber" integer NOT NULL,
    language text DEFAULT 'vi'::text NOT NULL,
    instructions text NOT NULL,
    "isPublished" boolean DEFAULT false NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: AuditEvent; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."AuditEvent" (
    id text NOT NULL,
    "schoolId" text NOT NULL,
    "actorId" text NOT NULL,
    action text NOT NULL,
    "targetType" text NOT NULL,
    "targetId" text NOT NULL,
    reason text,
    metadata jsonb,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: CounselorAvailability; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."CounselorAvailability" (
    id text NOT NULL,
    "schoolId" text NOT NULL,
    "counselorId" text NOT NULL,
    "startAt" timestamp(3) without time zone NOT NULL,
    "endAt" timestamp(3) without time zone NOT NULL,
    timezone text DEFAULT 'Asia/Ho_Chi_Minh'::text NOT NULL,
    "isBooked" boolean DEFAULT false NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: KnowledgeArticle; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."KnowledgeArticle" (
    id text NOT NULL,
    "schoolId" text NOT NULL,
    title text NOT NULL,
    slug text NOT NULL,
    category text NOT NULL,
    summary text NOT NULL,
    content text NOT NULL,
    status public."KnowledgeStatus" DEFAULT 'DRAFT'::public."KnowledgeStatus" NOT NULL,
    version integer DEFAULT 1 NOT NULL,
    "authorId" text NOT NULL,
    "approverId" text,
    "publishedAt" timestamp(3) without time zone,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL,
    "coverImageUrl" text
);


--
-- Name: Notification; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."Notification" (
    id text NOT NULL,
    "schoolId" text NOT NULL,
    "recipientId" text NOT NULL,
    "templateCode" text NOT NULL,
    status text DEFAULT 'QUEUED'::text NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: RefreshToken; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."RefreshToken" (
    id text NOT NULL,
    "userId" text NOT NULL,
    "tokenHash" text NOT NULL,
    "expiresAt" timestamp(3) without time zone NOT NULL,
    "revokedAt" timestamp(3) without time zone,
    "rotatedAt" timestamp(3) without time zone,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: SafetyEvent; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."SafetyEvent" (
    id text NOT NULL,
    "schoolId" text NOT NULL,
    "userId" text NOT NULL,
    state public."SafetyState" NOT NULL,
    source text NOT NULL,
    escalated boolean DEFAULT false NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: School; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."School" (
    id text NOT NULL,
    code text NOT NULL,
    name text NOT NULL,
    timezone text DEFAULT 'Asia/Ho_Chi_Minh'::text NOT NULL,
    status public."SchoolStatus" DEFAULT 'ACTIVE'::public."SchoolStatus" NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


--
-- Name: User; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."User" (
    id text NOT NULL,
    "schoolId" text NOT NULL,
    username text NOT NULL,
    "displayName" text NOT NULL,
    "passwordHash" text NOT NULL,
    role public."Role" NOT NULL,
    "gradeClass" text,
    status public."UserStatus" DEFAULT 'ACTIVE'::public."UserStatus" NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


--
-- Name: _prisma_migrations; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public._prisma_migrations (
    id character varying(36) NOT NULL,
    checksum character varying(64) NOT NULL,
    finished_at timestamp with time zone,
    migration_name character varying(255) NOT NULL,
    logs text,
    rolled_back_at timestamp with time zone,
    started_at timestamp with time zone DEFAULT now() NOT NULL,
    applied_steps_count integer DEFAULT 0 NOT NULL
);


--
-- Data for Name: Appointment; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public."Appointment" (id, "schoolId", "studentId", "counselorId", "availabilityId", status, "createdAt", "updatedAt") FROM stdin;
\.


--
-- Data for Name: AppointmentEvent; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public."AppointmentEvent" (id, "appointmentId", "actorId", "fromStatus", "toStatus", "createdAt") FROM stdin;
\.


--
-- Data for Name: AssessmentAnswer; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public."AssessmentAnswer" (id, "sessionId", "questionId", "optionId") FROM stdin;
\.


--
-- Data for Name: AssessmentDefinition; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public."AssessmentDefinition" (id, "schoolId", code, title, description, "isActive", "createdAt") FROM stdin;
cmxdgdm2i000sa1x4svc2js43	cmxdetwqc0000a1o0eh446ysk	DASS-21	Thang đo Đánh giá Lo âu - Trầm cảm - Căng thẳng (DASS-21)	Giúp học sinh tự nhận diện mức độ căng thẳng, lo âu và trầm cảm trong 1 tuần qua.	t	2026-12-07 15:56:36.475
cmxdge36r000ua16krwzbgjzr	cmxdetwqc0000a1o0eh446ysk	ESS-10	Thang đo Mức độ Áp lực Học đường (Rút gọn)	Đánh giá mức độ ảnh hưởng của bài vở, thi cử và kỳ vọng điểm số đến tinh thần học sinh.	t	2026-12-07 15:56:58.659
cmxdgjf72000wa1dwngncqzsc	cmxdetwqc0000a1o0eh446ysk	RIASEC-MINI	Trắc nghiệm Khám phá Xu hướng Nghề nghiệp (Holland Rút gọn)	Giúp học sinh THCS & THPT nhận diện nhóm tính cách nổi trội để định hướng chọn tổ hợp môn và ngành nghề phù hợp.	t	2026-12-07 16:01:07.502
cmxdgjfb0003oa1dwkp1q22or	cmxdetwqc0000a1o0eh446ysk	SSB-8	Bảng kiểm Mức độ An toàn Học đường & Thích ứng Xã hội	Sàng lọc sớm nguy cơ bị bắt nạt học đường, cô lập xã hội hoặc hành vi lệch chuẩn.	t	2026-12-07 16:01:07.644
cmxdgqlke0010a1rwi8yzywwl	cmxdetwqc0000a1o0eh446ysk	RSES-10	Thang đo Lòng tự trọng & Sự tự tin Bản thân (Rosenberg)	Giúp học sinh nhận diện mức độ chấp nhận bản thân, sự tự tin và xu hướng tự ti, so sánh mình với người khác.	t	2026-12-07 16:06:42.351
cmxdgqlm0003wa1rwyvh2apmw	cmxdetwqc0000a1o0eh446ysk	SLM-10	Bảng đánh giá Phương pháp & Động cơ Học tập	Xác định rào cản trong việc học (mất tập trung, trì hoãn, thiếu phương pháp hay mất động lực) dựa trên chuyên đề Tư vấn học tập.	t	2026-12-07 16:06:42.408
cmxdgqlnc006sa1rwy9nk1p9m	cmxdetwqc0000a1o0eh446ysk	IAD-8	Thang đo Sàng lọc Cân bằng Sử dụng Game & Mạng xã hội	Giúp học sinh tự kiểm tra mức độ phụ thuộc vào điện thoại, game online và mạng xã hội trong đời sống hàng ngày.	t	2026-12-07 16:06:42.457
\.


--
-- Data for Name: AssessmentOption; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public."AssessmentOption" (id, "questionId", label, score, "orderIndex") FROM stdin;
cmxdgjf7h0012a1dwpjmyizsp	cmxdgjf7d0010a1dw4pxdlrr1	Không thích	0	1
cmxdgjf7r0014a1dwavvsr9yt	cmxdgjf7d0010a1dw4pxdlrr1	Bình thường / Hơi thích	1	2
cmxdgjf7t0016a1dwymcbhc9c	cmxdgjf7d0010a1dw4pxdlrr1	Rất thích	2	3
cmxdgjf7x001aa1dw2u06a53p	cmxdgjf7v0018a1dw523rzfw7	Không thích	0	1
cmxdgjf7z001ca1dwt5qbabhq	cmxdgjf7v0018a1dw523rzfw7	Bình thường / Hơi thích	1	2
cmxdgjf81001ea1dwdo37jzmp	cmxdgjf7v0018a1dw523rzfw7	Rất thích	2	3
cmxdgjf88001ia1dwddic6u7f	cmxdgjf85001ga1dwxiwg3t9z	Không thích	0	1
cmxdgjf8a001ka1dwla5p79qg	cmxdgjf85001ga1dwxiwg3t9z	Bình thường / Hơi thích	1	2
cmxdgjf8c001ma1dwybvi23pc	cmxdgjf85001ga1dwxiwg3t9z	Rất thích	2	3
cmxdgjf8f001qa1dwhideh3rq	cmxdgjf8d001oa1dwksnq3wj6	Không thích	0	1
cmxdgjf8h001sa1dw3iumyk65	cmxdgjf8d001oa1dwksnq3wj6	Bình thường / Hơi thích	1	2
cmxdgjf8j001ua1dwscnyn67i	cmxdgjf8d001oa1dwksnq3wj6	Rất thích	2	3
cmxdgjf8q001ya1dwfhoa0lca	cmxdgjf8m001wa1dwkyacijyl	Không thích	0	1
cmxdgjf8s0020a1dw6nbo3zve	cmxdgjf8m001wa1dwkyacijyl	Bình thường / Hơi thích	1	2
cmxdgjf8t0022a1dwhz955qto	cmxdgjf8m001wa1dwkyacijyl	Rất thích	2	3
cmxdgjf8y0026a1dwpox82mrz	cmxdgjf8v0024a1dwge6uxx15	Không thích	0	1
cmxdgjf900028a1dwaki64eu0	cmxdgjf8v0024a1dwge6uxx15	Bình thường / Hơi thích	1	2
cmxdgjf93002aa1dwe1d3xo5b	cmxdgjf8v0024a1dwge6uxx15	Rất thích	2	3
cmxdgjf97002ea1dwy37cd3kx	cmxdgjf95002ca1dwsrt6e774	Không thích	0	1
cmxdgjf99002ga1dw6lahpt0m	cmxdgjf95002ca1dwsrt6e774	Bình thường / Hơi thích	1	2
cmxdgjf9c002ia1dw5hrbsyl8	cmxdgjf95002ca1dwsrt6e774	Rất thích	2	3
cmxdgjf9g002ma1dwyeoolg3l	cmxdgjf9e002ka1dw8ezj1s9z	Không thích	0	1
cmxdgjf9j002oa1dwix3x2dgn	cmxdgjf9e002ka1dw8ezj1s9z	Bình thường / Hơi thích	1	2
cmxdgjf9m002qa1dw8tgbzqct	cmxdgjf9e002ka1dw8ezj1s9z	Rất thích	2	3
cmxdgjf9q002ua1dw4nijdckh	cmxdgjf9o002sa1dwvvbgf4jw	Không thích	0	1
cmxdgjf9t002wa1dw4nnjtjwp	cmxdgjf9o002sa1dwvvbgf4jw	Bình thường / Hơi thích	1	2
cmxdgjf9v002ya1dwx8o7vmoa	cmxdgjf9o002sa1dwvvbgf4jw	Rất thích	2	3
cmxdgjfa00032a1dw4j05pxgi	cmxdgjf9x0030a1dwvyusydns	Không thích	0	1
cmxdgjfa30034a1dw8ierr7gy	cmxdgjf9x0030a1dwvyusydns	Bình thường / Hơi thích	1	2
cmxdgjfa50036a1dw2fd5wb3c	cmxdgjf9x0030a1dwvyusydns	Rất thích	2	3
cmxdgjfa9003aa1dwq59g9g57	cmxdgjfa70038a1dwemv1bvpv	Không thích	0	1
cmxdgjfac003ca1dwokrkkmqv	cmxdgjfa70038a1dwemv1bvpv	Bình thường / Hơi thích	1	2
cmxdgjfak003ea1dw546l183m	cmxdgjfa70038a1dwemv1bvpv	Rất thích	2	3
cmxdgjfar003ia1dwucpwbx7c	cmxdgjfao003ga1dwsc9v98v4	Không thích	0	1
cmxdgjfau003ka1dwzv917mf9	cmxdgjfao003ga1dwsc9v98v4	Bình thường / Hơi thích	1	2
cmxdgjfay003ma1dwxt8bxzqi	cmxdgjfao003ga1dwsc9v98v4	Rất thích	2	3
cmxdgjfbd003ua1dwul1iocfl	cmxdgjfba003sa1dwjjcopqrs	Không bao giờ	0	1
cmxdgjfbg003wa1dwgqrirmcy	cmxdgjfba003sa1dwjjcopqrs	Thỉnh thoảng (1-2 lần)	1	2
cmxdgjfbh003ya1dw0gb0aggj	cmxdgjfba003sa1dwjjcopqrs	Thường xuyên (Hàng tuần)	2	3
cmxdgjfbi0040a1dwzmz3e68v	cmxdgjfba003sa1dwjjcopqrs	Rất thường xuyên (Gần như mỗi ngày)	3	4
cmxdgjfbm0044a1dw5sknye5y	cmxdgjfbk0042a1dw1fik94lg	Không bao giờ	0	1
cmxdgjfbn0046a1dwyxifiik2	cmxdgjfbk0042a1dw1fik94lg	Thỉnh thoảng (1-2 lần)	1	2
cmxdgjfbp0048a1dwfajkoo1g	cmxdgjfbk0042a1dw1fik94lg	Thường xuyên (Hàng tuần)	2	3
cmxdgjfbq004aa1dwhdcu8txy	cmxdgjfbk0042a1dw1fik94lg	Rất thường xuyên (Gần như mỗi ngày)	3	4
cmxdgjfbv004ea1dwnetm3fjc	cmxdgjfbs004ca1dwh9kqpaj3	Không bao giờ	0	1
cmxdgjfby004ga1dws49xbm9c	cmxdgjfbs004ca1dwh9kqpaj3	Thỉnh thoảng (1-2 lần)	1	2
cmxdgjfc0004ia1dwq33w5abs	cmxdgjfbs004ca1dwh9kqpaj3	Thường xuyên (Hàng tuần)	2	3
cmxdgjfc1004ka1dwifiipd2k	cmxdgjfbs004ca1dwh9kqpaj3	Rất thường xuyên (Gần như mỗi ngày)	3	4
cmxdgjfc4004oa1dws3yp1yn9	cmxdgjfc3004ma1dwbicw02pi	Không bao giờ	0	1
cmxdgjfc6004qa1dwnptqgh7k	cmxdgjfc3004ma1dwbicw02pi	Thỉnh thoảng (1-2 lần)	1	2
cmxdgjfc7004sa1dwboywttid	cmxdgjfc3004ma1dwbicw02pi	Thường xuyên (Hàng tuần)	2	3
cmxdgjfc9004ua1dwu1i553ha	cmxdgjfc3004ma1dwbicw02pi	Rất thường xuyên (Gần như mỗi ngày)	3	4
cmxdgjfcd004ya1dwv9tpxnjd	cmxdgjfcb004wa1dww0hffpev	Không bao giờ	0	1
cmxdgjfcg0050a1dwmbnlsxsa	cmxdgjfcb004wa1dww0hffpev	Thỉnh thoảng (1-2 lần)	1	2
cmxdgjfch0052a1dwmgc77t37	cmxdgjfcb004wa1dww0hffpev	Thường xuyên (Hàng tuần)	2	3
cmxdgjfcj0054a1dwkxustjes	cmxdgjfcb004wa1dww0hffpev	Rất thường xuyên (Gần như mỗi ngày)	3	4
cmxdgjfcm0058a1dwnuxzjbm4	cmxdgjfck0056a1dwq25exdoc	Không bao giờ	0	1
cmxdgjfcn005aa1dwzpf8ds5o	cmxdgjfck0056a1dwq25exdoc	Thỉnh thoảng (1-2 lần)	1	2
cmxdgjfcp005ca1dw15u1f1yt	cmxdgjfck0056a1dwq25exdoc	Thường xuyên (Hàng tuần)	2	3
cmxdgjfcr005ea1dwgymzin1w	cmxdgjfck0056a1dwq25exdoc	Rất thường xuyên (Gần như mỗi ngày)	3	4
cmxdgjfcv005ia1dw1m9nztkq	cmxdgjfct005ga1dwxpt4vk9k	Không bao giờ	0	1
cmxdgjfcw005ka1dwmjxzqmuy	cmxdgjfct005ga1dwxpt4vk9k	Thỉnh thoảng (1-2 lần)	1	2
cmxdgjfcy005ma1dwfwn1edb1	cmxdgjfct005ga1dwxpt4vk9k	Thường xuyên (Hàng tuần)	2	3
cmxdgjfcz005oa1dw17b87jz3	cmxdgjfct005ga1dwxpt4vk9k	Rất thường xuyên (Gần như mỗi ngày)	3	4
cmxdgjfd2005sa1dwdp73bx7d	cmxdgjfd1005qa1dwg9f3i97x	Không bao giờ	0	1
cmxdgjfd3005ua1dw9776glyk	cmxdgjfd1005qa1dwg9f3i97x	Thỉnh thoảng (1-2 lần)	1	2
cmxdgjfd4005wa1dw4syinz7t	cmxdgjfd1005qa1dwg9f3i97x	Thường xuyên (Hàng tuần)	2	3
cmxdgjfd5005ya1dwx0id0m9b	cmxdgjfd1005qa1dwg9f3i97x	Rất thường xuyên (Gần như mỗi ngày)	3	4
cmxdgqlkn0016a1rwcdn7x2ov	cmxdgqlkl0014a1rwfjrn8wet	Hoàn toàn không đồng ý	1	1
cmxdgqlks0018a1rwe4emmcub	cmxdgqlkl0014a1rwfjrn8wet	Không đồng ý	2	2
cmxdgqlkt001aa1rw8hyupzmw	cmxdgqlkl0014a1rwfjrn8wet	Đồng ý	3	3
cmxdgqlkt001ca1rwrqb9gpzn	cmxdgqlkl0014a1rwfjrn8wet	Hoàn toàn đồng ý	4	4
cmxdgqlkv001ga1rws26gkm7q	cmxdgqlku001ea1rwwc6rabff	Hoàn toàn không đồng ý	1	1
cmxdgqlkw001ia1rw0f0c2hfb	cmxdgqlku001ea1rwwc6rabff	Không đồng ý	2	2
cmxdgqlkw001ka1rw6gvvntgl	cmxdgqlku001ea1rwwc6rabff	Đồng ý	3	3
cmxdgqlkx001ma1rwn72q8j9e	cmxdgqlku001ea1rwwc6rabff	Hoàn toàn đồng ý	4	4
cmxdgqlkz001qa1rwatte9lke	cmxdgqlky001oa1rwd2ky8fds	Hoàn toàn không đồng ý	1	1
cmxdgqlkz001sa1rwk1dsmwmo	cmxdgqlky001oa1rwd2ky8fds	Không đồng ý	2	2
cmxdgqll0001ua1rwbtknl7co	cmxdgqlky001oa1rwd2ky8fds	Đồng ý	3	3
cmxdgqll1001wa1rwg6xihbv9	cmxdgqlky001oa1rwd2ky8fds	Hoàn toàn đồng ý	4	4
cmxdgqll20020a1rw1czly4gb	cmxdgqll1001ya1rwn2sh5vts	Hoàn toàn không đồng ý	1	1
cmxdgqll30022a1rw9hh6vwsy	cmxdgqll1001ya1rwn2sh5vts	Không đồng ý	2	2
cmxdgqll30024a1rw0x3o2ti7	cmxdgqll1001ya1rwn2sh5vts	Đồng ý	3	3
cmxdgqll50026a1rwpzig1trv	cmxdgqll1001ya1rwn2sh5vts	Hoàn toàn đồng ý	4	4
cmxdgqll7002aa1rwt13lxrjv	cmxdgqll60028a1rw34rjwahf	Hoàn toàn không đồng ý	1	1
cmxdgqll8002ca1rwekkfkqf3	cmxdgqll60028a1rw34rjwahf	Không đồng ý	2	2
cmxdgqll9002ea1rwjkx7iubb	cmxdgqll60028a1rw34rjwahf	Đồng ý	3	3
cmxdgqlla002ga1rw5vd71w5e	cmxdgqll60028a1rw34rjwahf	Hoàn toàn đồng ý	4	4
cmxdgqllb002ka1rwxjbo5jrg	cmxdgqlla002ia1rwlz80o2bt	Hoàn toàn không đồng ý	1	1
cmxdgqllc002ma1rw4zpvt3a4	cmxdgqlla002ia1rwlz80o2bt	Không đồng ý	2	2
cmxdgqllc002oa1rwvud7gu1l	cmxdgqlla002ia1rwlz80o2bt	Đồng ý	3	3
cmxdgqlld002qa1rw5jcufbpz	cmxdgqlla002ia1rwlz80o2bt	Hoàn toàn đồng ý	4	4
cmxdgqllf002ua1rw8amy57cp	cmxdgqlle002sa1rwqnh4272d	Hoàn toàn không đồng ý	1	1
cmxdgqllg002wa1rwmwkfwymn	cmxdgqlle002sa1rwqnh4272d	Không đồng ý	2	2
cmxdgqllh002ya1rwrr0gssfu	cmxdgqlle002sa1rwqnh4272d	Đồng ý	3	3
cmxdgqllj0030a1rwi1btw1c8	cmxdgqlle002sa1rwqnh4272d	Hoàn toàn đồng ý	4	4
cmxdgqlln0034a1rwfluddljl	cmxdgqlll0032a1rwwu6dkseq	Hoàn toàn không đồng ý	1	1
cmxdgqllo0036a1rww8hb3vwj	cmxdgqlll0032a1rwwu6dkseq	Không đồng ý	2	2
cmxdgqllp0038a1rwr2xppbxo	cmxdgqlll0032a1rwwu6dkseq	Đồng ý	3	3
cmxdgqllr003aa1rwlj6ms7kd	cmxdgqlll0032a1rwwu6dkseq	Hoàn toàn đồng ý	4	4
cmxdgqlls003ea1rw2umbsdwp	cmxdgqlls003ca1rw6wq9ap9i	Hoàn toàn không đồng ý	1	1
cmxdgqllt003ga1rwbwi2upzo	cmxdgqlls003ca1rw6wq9ap9i	Không đồng ý	2	2
cmxdgqllu003ia1rwmswnyvk9	cmxdgqlls003ca1rw6wq9ap9i	Đồng ý	3	3
cmxdgqllv003ka1rwfflq4x9a	cmxdgqlls003ca1rw6wq9ap9i	Hoàn toàn đồng ý	4	4
cmxdgqllx003oa1rwnxp1thyl	cmxdgqllv003ma1rwv2qjl4qx	Hoàn toàn không đồng ý	1	1
cmxdgqlly003qa1rwt47ekxry	cmxdgqllv003ma1rwv2qjl4qx	Không đồng ý	2	2
cmxdgqllz003sa1rwppdzsxyf	cmxdgqllv003ma1rwv2qjl4qx	Đồng ý	3	3
cmxdgqllz003ua1rwlpuxbnnv	cmxdgqllv003ma1rwv2qjl4qx	Hoàn toàn đồng ý	4	4
cmxdgqlm70042a1rwwy3vxhly	cmxdgqlm60040a1rwmt4rehps	Hiếm khi / Không bao giờ	0	1
cmxdgqlm80044a1rwx4jfg1ew	cmxdgqlm60040a1rwmt4rehps	Thỉnh thoảng	1	2
cmxdgqlm90046a1rw3q4nseqq	cmxdgqlm60040a1rwmt4rehps	Thường xuyên	2	3
cmxdgqlm90048a1rwxd571afn	cmxdgqlm60040a1rwmt4rehps	Luôn luôn	3	4
cmxdgqlmb004ca1rw6iwmwosc	cmxdgqlma004aa1rwft4oidlw	Hiếm khi / Không bao giờ	0	1
cmxdgqlmc004ea1rwjeihfz7i	cmxdgqlma004aa1rwft4oidlw	Thỉnh thoảng	1	2
cmxdgqlme004ga1rww4w5p1ev	cmxdgqlma004aa1rwft4oidlw	Thường xuyên	2	3
cmxdgqlmg004ia1rwq8p8yidd	cmxdgqlma004aa1rwft4oidlw	Luôn luôn	3	4
cmxdgqlmi004ma1rwb6hdcbao	cmxdgqlmh004ka1rwdtm933ot	Hiếm khi / Không bao giờ	0	1
cmxdgqlmk004oa1rwarl3runr	cmxdgqlmh004ka1rwdtm933ot	Thỉnh thoảng	1	2
cmxdgqlml004qa1rwqd7pm9qo	cmxdgqlmh004ka1rwdtm933ot	Thường xuyên	2	3
cmxdgqlml004sa1rw6zygnbz6	cmxdgqlmh004ka1rwdtm933ot	Luôn luôn	3	4
cmxdgqlmn004wa1rwla3b3hs9	cmxdgqlmm004ua1rw4xm26zds	Hiếm khi / Không bao giờ	0	1
cmxdgqlmo004ya1rw9bm3e7mk	cmxdgqlmm004ua1rw4xm26zds	Thỉnh thoảng	1	2
cmxdgqlmo0050a1rwl8gnmp5s	cmxdgqlmm004ua1rw4xm26zds	Thường xuyên	2	3
cmxdgqlmp0052a1rwf1nj53i2	cmxdgqlmm004ua1rw4xm26zds	Luôn luôn	3	4
cmxdgqlmq0056a1rwcc5nuin9	cmxdgqlmq0054a1rwebplqcyw	Hiếm khi / Không bao giờ	0	1
cmxdgqlmr0058a1rwcipjojfg	cmxdgqlmq0054a1rwebplqcyw	Thỉnh thoảng	1	2
cmxdgqlms005aa1rwe59dvp7g	cmxdgqlmq0054a1rwebplqcyw	Thường xuyên	2	3
cmxdgqlms005ca1rw3lekesjr	cmxdgqlmq0054a1rwebplqcyw	Luôn luôn	3	4
cmxdgqlmu005ga1rwy5dvjhaj	cmxdgqlmt005ea1rwp90lp0u4	Hiếm khi / Không bao giờ	0	1
cmxdgqlmu005ia1rwilbqeksn	cmxdgqlmt005ea1rwp90lp0u4	Thỉnh thoảng	1	2
cmxdgqlmv005ka1rwm6tc6gt7	cmxdgqlmt005ea1rwp90lp0u4	Thường xuyên	2	3
cmxdgqlmw005ma1rwn1glrl0h	cmxdgqlmt005ea1rwp90lp0u4	Luôn luôn	3	4
cmxdgqlmx005qa1rwxz2npx7w	cmxdgqlmw005oa1rw8v3wj2oi	Hiếm khi / Không bao giờ	0	1
cmxdgqlmy005sa1rwk59onmdu	cmxdgqlmw005oa1rw8v3wj2oi	Thỉnh thoảng	1	2
cmxdgqln0005ua1rwqsb0ln7t	cmxdgqlmw005oa1rw8v3wj2oi	Thường xuyên	2	3
cmxdgqln1005wa1rwkp8ztihx	cmxdgqlmw005oa1rw8v3wj2oi	Luôn luôn	3	4
cmxdgqln30060a1rwm54xck76	cmxdgqln2005ya1rwoxysmd3q	Hiếm khi / Không bao giờ	0	1
cmxdgqln30062a1rwkytoir3z	cmxdgqln2005ya1rwoxysmd3q	Thỉnh thoảng	1	2
cmxdgqln40064a1rwkytdd6gw	cmxdgqln2005ya1rwoxysmd3q	Thường xuyên	2	3
cmxdgqln50066a1rwr2fng5lx	cmxdgqln2005ya1rwoxysmd3q	Luôn luôn	3	4
cmxdgqln6006aa1rwl25s5xd4	cmxdgqln50068a1rw8wzyfpu1	Hiếm khi / Không bao giờ	0	1
cmxdgqln7006ca1rw8m97zmjt	cmxdgqln50068a1rw8wzyfpu1	Thỉnh thoảng	1	2
cmxdgqln8006ea1rwrmri2d7b	cmxdgqln50068a1rw8wzyfpu1	Thường xuyên	2	3
cmxdgqln8006ga1rwdow0vwk5	cmxdgqln50068a1rw8wzyfpu1	Luôn luôn	3	4
cmxdgqlna006ka1rwl73n6uaz	cmxdgqln9006ia1rwsuagwu3r	Hiếm khi / Không bao giờ	0	1
cmxdgqlna006ma1rwuf1q7mt5	cmxdgqln9006ia1rwsuagwu3r	Thỉnh thoảng	1	2
cmxdgqlnb006oa1rwypua85x4	cmxdgqln9006ia1rwsuagwu3r	Thường xuyên	2	3
cmxdgqlnc006qa1rwps7djh94	cmxdgqln9006ia1rwsuagwu3r	Luôn luôn	3	4
cmxdgqlnh006ya1rwv8akxbuf	cmxdgqlng006wa1rwocjbz5sq	Không bao giờ	0	1
cmxdgqlni0070a1rwr1jh17ju	cmxdgqlng006wa1rwocjbz5sq	Thỉnh thoảng	1	2
cmxdgqlnj0072a1rw4bwm7zc3	cmxdgqlng006wa1rwocjbz5sq	Thường xuyên	2	3
cmxdgqlnk0074a1rw65ge39sj	cmxdgqlng006wa1rwocjbz5sq	Rất thường xuyên	3	4
cmxdgqlnn0078a1rw8sk44y05	cmxdgqlnk0076a1rw277hpnjn	Không bao giờ	0	1
cmxdgqlno007aa1rwzmlr23eh	cmxdgqlnk0076a1rw277hpnjn	Thỉnh thoảng	1	2
cmxdgqlno007ca1rwfrs4dtff	cmxdgqlnk0076a1rw277hpnjn	Thường xuyên	2	3
cmxdgqlnp007ea1rwzgt6eg16	cmxdgqlnk0076a1rw277hpnjn	Rất thường xuyên	3	4
cmxdgqlnq007ia1rwzzgavoco	cmxdgqlnq007ga1rw8b1l3ghi	Không bao giờ	0	1
cmxdgqlnr007ka1rwpxvlu4nv	cmxdgqlnq007ga1rw8b1l3ghi	Thỉnh thoảng	1	2
cmxdgqlns007ma1rw0mdolb7s	cmxdgqlnq007ga1rw8b1l3ghi	Thường xuyên	2	3
cmxdgqlns007oa1rwhopbzox1	cmxdgqlnq007ga1rw8b1l3ghi	Rất thường xuyên	3	4
cmxdgqlnt007sa1rwlbuv65xu	cmxdgqlnt007qa1rwzumpu8y7	Không bao giờ	0	1
cmxdgqlnu007ua1rwuo0vvhvy	cmxdgqlnt007qa1rwzumpu8y7	Thỉnh thoảng	1	2
cmxdgqlnv007wa1rwnka3548a	cmxdgqlnt007qa1rwzumpu8y7	Thường xuyên	2	3
cmxdgqlnv007ya1rwdajls4lr	cmxdgqlnt007qa1rwzumpu8y7	Rất thường xuyên	3	4
cmxdgqlny0082a1rwtfm4a9uo	cmxdgqlnw0080a1rwv2rode7j	Không bao giờ	0	1
cmxdgqlnz0084a1rwmmjlvakr	cmxdgqlnw0080a1rwv2rode7j	Thỉnh thoảng	1	2
cmxdgqlo00086a1rwg5f5w0aa	cmxdgqlnw0080a1rwv2rode7j	Thường xuyên	2	3
cmxdgqlo00088a1rw7rju0z1x	cmxdgqlnw0080a1rwv2rode7j	Rất thường xuyên	3	4
cmxdgqlo2008ca1rwbxxa5usc	cmxdgqlo1008aa1rwzavgr357	Không bao giờ	0	1
cmxdgqlo2008ea1rwpebev72o	cmxdgqlo1008aa1rwzavgr357	Thỉnh thoảng	1	2
cmxdgqlo3008ga1rwg33gcp2h	cmxdgqlo1008aa1rwzavgr357	Thường xuyên	2	3
cmxdgqlo3008ia1rwrgxf3m7d	cmxdgqlo1008aa1rwzavgr357	Rất thường xuyên	3	4
cmxdgqlo5008ma1rwgehasxko	cmxdgqlo4008ka1rw34a5woeq	Không bao giờ	0	1
cmxdgqlo5008oa1rw2y7hsh6q	cmxdgqlo4008ka1rw34a5woeq	Thỉnh thoảng	1	2
cmxdgqlo6008qa1rw465o2vax	cmxdgqlo4008ka1rw34a5woeq	Thường xuyên	2	3
cmxdgqlo6008sa1rwc0qc1d8c	cmxdgqlo4008ka1rw34a5woeq	Rất thường xuyên	3	4
cmxdgqlo8008wa1rwvdekf85n	cmxdgqlo7008ua1rwufqskm86	Không bao giờ	0	1
cmxdgqlo8008ya1rwpv9w4vx7	cmxdgqlo7008ua1rwufqskm86	Thỉnh thoảng	1	2
cmxdgqlo90090a1rw01g7z08d	cmxdgqlo7008ua1rwufqskm86	Thường xuyên	2	3
cmxdgqlo90092a1rw24evl4ow	cmxdgqlo7008ua1rwufqskm86	Rất thường xuyên	3	4
\.


--
-- Data for Name: AssessmentQuestion; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public."AssessmentQuestion" (id, "versionId", "orderIndex", prompt, "isHighRisk") FROM stdin;
cmxdge36z000ya16k3eo7e8bq	cmxdge36x000wa16kr24mqrco	1	Tôi cảm thấy khối lượng bài tập về nhà và bài kiểm tra quá nhiều.	f
cmxdgjf7d0010a1dw4pxdlrr1	cmxdgjf79000ya1dwbsje7duh	1	Sửa chữa đồ điện tử, lắp ráp mô hình hoặc làm các công việc thực hành kỹ thuật.	f
cmxdgjf7v0018a1dw523rzfw7	cmxdgjf79000ya1dwbsje7duh	2	Tham gia các hoạt động ngoài trời, thể thao hoặc trồng trọt, chăm sóc cây cối/vật nuôi.	f
cmxdgjf85001ga1dwxiwg3t9z	cmxdgjf79000ya1dwbsje7duh	3	Tìm hiểu nguyên lý khoa học, giải các bài toán logic hoặc làm thí nghiệm.	f
cmxdgjf8d001oa1dwksnq3wj6	cmxdgjf79000ya1dwbsje7duh	4	Đọc sách phân tích chuyên sâu, nghiên cứu dữ liệu và khám phá điều mới.	f
cmxdgjf8m001wa1dwkyacijyl	cmxdgjf79000ya1dwbsje7duh	5	Vẽ tranh, thiết kế đồ họa, chơi nhạc cụ, viết lách hoặc sáng tạo nội dung.	f
cmxdgjf8v0024a1dwge6uxx15	cmxdgjf79000ya1dwbsje7duh	6	Thể hiện cảm xúc và ý tưởng theo phong cách tự do, không thích sự gò bó khuôn mẫu.	f
cmxdgjf95002ca1dwsrt6e774	cmxdgjf79000ya1dwbsje7duh	7	Lắng nghe, chia sẻ và giúp đỡ bạn bè giải quyết các khó khăn trong cuộc sống.	f
cmxdgjf9e002ka1dw8ezj1s9z	cmxdgjf79000ya1dwbsje7duh	8	Tham gia hoạt động tình nguyện, giảng bài cho người khác hoặc làm việc nhóm.	f
cmxdgjf9o002sa1dwvvbgf4jw	cmxdgjf79000ya1dwbsje7duh	9	Thuyết trình trước đám đông, tranh biện hoặc thuyết phục người khác ủng hộ ý tưởng của mình.	f
cmxdgjf9x0030a1dwvyusydns	cmxdgjf79000ya1dwbsje7duh	10	Tổ chức sự kiện lớp/trường, làm lớp trưởng hoặc thử sức kinh doanh nhỏ.	f
cmxdgjfa70038a1dwemv1bvpv	cmxdgjf79000ya1dwbsje7duh	11	Sắp xếp tài liệu, lập kế hoạch chi tiết, quản lý sổ sách hoặc làm việc với bảng tính.	f
cmxdgjfao003ga1dwsc9v98v4	cmxdgjf79000ya1dwbsje7duh	12	Làm việc theo quy trình rõ ràng, cẩn thận và chính xác từng chi tiết.	f
cmxdgjfba003sa1dwjjcopqrs	cmxdgjfb7003qa1dwdaqf6o8u	1	Tôi bị bạn bè trêu chọc ác ý, đặt biệt danh xấu hoặc chế giễu ngoại hình.	f
cmxdgjfbk0042a1dw1fik94lg	cmxdgjfb7003qa1dwdaqf6o8u	2	Tôi cảm thấy mình cố tình bị tẩy chay, cô lập khỏi các hoạt động chung của lớp.	f
cmxdgjfbs004ca1dwh9kqpaj3	cmxdgjfb7003qa1dwdaqf6o8u	3	Tôi bị nói xấu, tung tin đồn hoặc công kích trên mạng xã hội / nhóm chat.	f
cmxdgjfc3004ma1dwbicw02pi	cmxdgjfb7003qa1dwdaqf6o8u	4	Tôi lo sợ bị đe dọa, xô đẩy hoặc gây hấn về mặt thể chất khi đến trường.	f
cmxdgjfcb004wa1dww0hffpev	cmxdgjfb7003qa1dwdaqf6o8u	5	Tôi cảm thấy sợ hãi, chán nản và chỉ muốn nghỉ học mỗi sáng thức dậy.	f
cmxdgjfck0056a1dwq25exdoc	cmxdgjfb7003qa1dwdaqf6o8u	6	Tôi cảm thấy rất khó kiềm chế cơn nóng giận và dễ dùng lời nói/hành động mạnh với người khác.	f
cmxdgjfct005ga1dwxpt4vk9k	cmxdgjfb7003qa1dwdaqf6o8u	7	Tôi dành quá nhiều thời gian chơi game/mạng xã hội đến mức bỏ bê học tập và giấc ngủ.	f
cmxdgjfd1005qa1dwg9f3i97x	cmxdgjfb7003qa1dwdaqf6o8u	8	Khi gặp chuyện ấm ức ở trường, tôi cảm thấy không có ai đủ tin cậy để chia sẻ.	f
cmxdgqlkl0014a1rwfjrn8wet	cmxdgqlkj0012a1rwha30jepe	1	Tôi cảm thấy mình là người có giá trị, ít nhất là ngang bằng với những người khác.	f
cmxdgqlku001ea1rwwc6rabff	cmxdgqlkj0012a1rwha30jepe	2	Tôi cảm thấy mình có nhiều phẩm chất tốt đẹp.	f
cmxdgqlky001oa1rwd2ky8fds	cmxdgqlkj0012a1rwha30jepe	3	Nhìn chung, tôi có xu hướng nghĩ rằng mình là một kẻ thất bại.	f
cmxdgqll1001ya1rwn2sh5vts	cmxdgqlkj0012a1rwha30jepe	4	Tôi có thể làm mọi việc tốt như hầu hết những bạn khác.	f
cmxdgqll60028a1rw34rjwahf	cmxdgqlkj0012a1rwha30jepe	5	Tôi cảm thấy mình không có nhiều điều để tự hào.	f
cmxdgqlla002ia1rwlz80o2bt	cmxdgqlkj0012a1rwha30jepe	6	Tôi có thái độ tích cực đối với bản thân mình.	f
cmxdgqlle002sa1rwqnh4272d	cmxdgqlkj0012a1rwha30jepe	7	Nhìn chung, tôi hài lòng với con người hiện tại của mình.	f
cmxdgqlll0032a1rwwu6dkseq	cmxdgqlkj0012a1rwha30jepe	8	Tôi ước gì mình có thể tôn trọng bản thân nhiều hơn.	f
cmxdgqlls003ca1rw6wq9ap9i	cmxdgqlkj0012a1rwha30jepe	9	Đôi lúc tôi thực sự cảm thấy mình thật vô dụng.	f
cmxdgqllv003ma1rwv2qjl4qx	cmxdgqlkj0012a1rwha30jepe	10	Thỉnh thoảng tôi nghĩ mình chẳng được tích sự gì cả.	f
cmxdgqlm60040a1rwmt4rehps	cmxdgqlm5003ya1rwp4pe38a0	1	Khi ngồi vào bàn học, tôi rất dễ bị phân tâm bởi điện thoại, mạng xã hội hoặc tiếng ồn xung quanh.	f
cmxdgqlma004aa1rwft4oidlw	cmxdgqlm5003ya1rwp4pe38a0	2	Tôi thường xuyên trì hoãn việc làm bài tập cho đến sát hạn nộp hoặc sát ngày thi mới học dồn.	f
cmxdgqlmh004ka1rwdtm933ot	cmxdgqlm5003ya1rwp4pe38a0	3	Tôi không có thời gian biểu học tập rõ ràng và thường không biết nên bắt đầu từ môn nào.	f
cmxdgqlmm004ua1rw4xm26zds	cmxdgqlm5003ya1rwp4pe38a0	4	Tôi chủ yếu học thuộc lòng máy móc mà chưa biết cách tóm tắt ý chính hay sơ đồ hóa kiến thức.	f
cmxdgqlmq0054a1rwebplqcyw	cmxdgqlm5003ya1rwp4pe38a0	5	Tôi cảm thấy chán nản, không hiểu mình đang học những kiến thức này để làm gì.	f
cmxdgqlmt005ea1rwp90lp0u4	cmxdgqlm5003ya1rwp4pe38a0	6	Khi gặp bài khó hoặc không hiểu bài trên lớp, tôi ngại hỏi thầy cô và bạn bè.	f
cmxdgqlmw005oa1rw8v3wj2oi	cmxdgqlm5003ya1rwp4pe38a0	7	Tôi thường xuyên thức khuya học bài nhưng ban ngày trên lớp lại uể oải, buồn ngủ.	f
cmxdgqln2005ya1rwoxysmd3q	cmxdgqlm5003ya1rwp4pe38a0	8	Khi vào phòng thi, tôi hay bị cuống, phân bổ thời gian không hợp lý dẫn đến làm sót câu dễ.	f
cmxdgqln50068a1rw8wzyfpu1	cmxdgqlm5003ya1rwp4pe38a0	9	Chỉ cần gặp một điểm số kém là tôi muốn bỏ cuộc và nghĩ mình không có năng lực ở môn học đó.	f
cmxdgqln9006ia1rwsuagwu3r	cmxdgqlm5003ya1rwp4pe38a0	10	Góc học tập của tôi bừa bộn hoặc không đủ yên tĩnh khiến tôi khó duy trì sự tập trung quá 15 phút.	f
cmxdgqlng006wa1rwocjbz5sq	cmxdgqlnf006ua1rw0p8uz28t	1	Tôi thường xuyên dùng điện thoại/chơi game lâu hơn nhiều so với thời gian dự định ban đầu.	f
cmxdgqlnk0076a1rw277hpnjn	cmxdgqlnf006ua1rw0p8uz28t	2	Tôi tìm đến game hoặc mạng xã hội như cách duy nhất để trốn tránh nỗi buồn, sự lo âu hoặc áp lực.	f
cmxdgqlnq007ga1rw8b1l3ghi	cmxdgqlnf006ua1rw0p8uz28t	3	Tôi cảm thấy bồn chồn, bực bội hoặc cáu gắt khi bị ngắt kết nối mạng hoặc bị người lớn nhắc cất điện thoại.	f
cmxdgqlnt007qa1rwzumpu8y7	cmxdgqlnf006ua1rw0p8uz28t	4	Việc học tập và điểm số của tôi bị giảm sút vì dành quá nhiều thời gian cho thiết bị điện tử.	f
cmxdgqlnw0080a1rwv2rode7j	cmxdgqlnf006ua1rw0p8uz28t	5	Tôi thường xuyên thức quá khuya (sau 12h đêm) để lướt mạng hoặc chơi game.	f
cmxdgqlo1008aa1rwzavgr357	cmxdgqlnf006ua1rw0p8uz28t	6	Tôi thích giao tiếp qua mạng/game hơn là trò chuyện trực tiếp với gia đình và bạn bè ngoài đời.	f
cmxdgqlo4008ka1rw34a5woeq	cmxdgqlnf006ua1rw0p8uz28t	7	Tôi đã nhiều lần tự nhủ sẽ giảm bớt thời gian chơi game/lướt mạng nhưng không làm được.	f
cmxdgqlo7008ua1rwufqskm86	cmxdgqlnf006ua1rw0p8uz28t	8	Tôi không còn hứng thú với các hoạt động thể thao, sở thích ngoài trời như trước đây nữa.	f
\.


--
-- Data for Name: AssessmentResult; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public."AssessmentResult" (id, "sessionId", "totalScore", "highRiskFlag", recommendation, "createdAt") FROM stdin;
\.


--
-- Data for Name: AssessmentSession; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public."AssessmentSession" (id, "schoolId", "studentId", "versionId", "submittedAt", "createdAt") FROM stdin;
\.


--
-- Data for Name: AssessmentVersion; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public."AssessmentVersion" (id, "definitionId", "versionNumber", language, instructions, "isPublished", "createdAt") FROM stdin;
cmxdgdm2s000ua1x4b6zqprcc	cmxdgdm2i000sa1x4svc2js43	1	vi	Hãy đọc kỹ từng câu và chọn mức độ mô tả đúng nhất tình trạng của em trong SUỐT TUẦN QUA. Không có câu trả lời đúng hay sai.	t	2026-12-07 15:56:36.484
cmxdge36x000wa16kr24mqrco	cmxdge36r000ua16krwzbgjzr	1	vi	Chọn mức độ đồng ý của em với các nhận định dưới đây trong 1 tháng gần đây.	t	2026-12-07 15:56:58.666
cmxdgjf79000ya1dwbsje7duh	cmxdgjf72000wa1dwngncqzsc	1	vi	Đánh dấu mức độ yêu thích của em đối với các hoạt động dưới đây (không phụ thuộc vào việc em đã làm giỏi hay chưa).	t	2026-12-07 16:01:07.51
cmxdgjfb7003qa1dwdaqf6o8u	cmxdgjfb0003oa1dwkp1q22or	1	vi	Hãy chọn mức độ thường xuyên xảy ra với em trong 1 tháng gần đây. Thông tin của em được bảo mật.	t	2026-12-07 16:01:07.652
cmxdgqlkj0012a1rwha30jepe	cmxdgqlke0010a1rwi8yzywwl	1	vi	Dưới đây là một số câu nói mô tả cảm nhận chung về bản thân. Hãy chọn mức độ đồng ý phù hợp nhất với suy nghĩ hiện tại của em.	t	2026-12-07 16:06:42.356
cmxdgqlm5003ya1rwp4pe38a0	cmxdgqlm0003wa1rwyvh2apmw	1	vi	Đánh giá tần suất các thói quen học tập dưới đây của em trong học kỳ này.	t	2026-12-07 16:06:42.413
cmxdgqlnf006ua1rw0p8uz28t	cmxdgqlnc006sa1rwy9nk1p9m	1	vi	Hãy trả lời trung thực về thói quen sử dụng điện thoại, máy tính, chơi game hoặc lướt mạng xã hội của em trong 1 tháng qua.	t	2026-12-07 16:06:42.459
\.


--
-- Data for Name: AuditEvent; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public."AuditEvent" (id, "schoolId", "actorId", action, "targetType", "targetId", reason, metadata, "createdAt") FROM stdin;
\.


--
-- Data for Name: CounselorAvailability; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public."CounselorAvailability" (id, "schoolId", "counselorId", "startAt", "endAt", timezone, "isBooked", "createdAt") FROM stdin;
\.


--
-- Data for Name: KnowledgeArticle; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public."KnowledgeArticle" (id, "schoolId", title, slug, category, summary, content, status, version, "authorId", "approverId", "publishedAt", "createdAt", "updatedAt", "coverImageUrl") FROM stdin;
cmxdetwu6000ca1o0sy2cw3xf	cmxdetwqc0000a1o0eh446ysk	Quản lý căng thẳng trước kỳ thi: Giữ vững tâm lý trong phòng thi	managing-exam-stress	Tâm lý học đường	Nhận diện phản ứng lo âu thi cử của cơ thể và áp dụng các kỹ thuật điều hòa hơi thở, phân bổ thời gian để làm bài hiệu quả mà không bị choáng ngợp.	### 1. Vì sao càng gần ngày thi đầu óc càng dễ "trống rỗng"?\nKhi đứng trước một kỳ kiểm tra quan trọng, não bộ của học sinh thường kích hoạt phản ứng cảnh giác tự nhiên. Ở mức độ vừa phải, một chút hồi hộp giúp em tập trung và phản xạ nhanh hơn. Tuy nhiên, khi nỗi sợ điểm kém hoặc sợ làm gia đình thất vọng kéo dài, hệ thần kinh rơi vào trạng thái quá tải, gây ra các biểu hiện thực thể như: tim đập nhanh, đổ mồ hôi tay, đau đầu, đau bụng hoặc hiện tượng "đóng băng trí nhớ" (nhìn đề bài quen thuộc nhưng nhất thời không nhớ ra công thức).\n\n### 2. Chiến lược chuẩn bị tâm lý 7 ngày trước kỳ thi\n* **Ngừng học nhồi nhét vào đêm trước ngày thi:** Giấc ngủ sâu giúp não bộ củng cố và sắp xếp lại trí nhớ dài hạn. Thức trắng đêm khiến khả năng suy luận logic giảm sút rõ rệt vào sáng hôm sau.\n* **Lập danh sách ôn tập theo mức độ ưu tiên:** Chia kiến thức thành 3 nhóm: *Đã nắm vững* (chỉ cần lướt lại), *Cần luyện thêm* (dành 60% thời gian) và *Phần nâng cao khó* (không tự gây áp lực phải làm trọn vẹn nếu vượt quá sức).\n* **Mô phỏng không gian phòng thi:** Tự bấm giờ giải 1–2 đề trong không gian yên tĩnh, không mở tài liệu và tắt thông báo điện thoại để làm quen với áp lực thời gian.\n\n### 3. Quy trình 3 phút ổn định tâm lý ngay tại bàn thi\nNếu bước vào phòng thi và cảm thấy hồi hộp, tay run, hãy thực hiện ngay 3 bước sau trước khi cầm bút:\n1. **Kỹ thuật thở 4–7–8:** Hít vào nhẹ nhàng bằng mũi trong 4 giây, giữ hơi thở trong 7 giây và thở ra từ từ qua miệng trong 8 giây. Lặp lại 3–4 nhịp để đưa nhịp tim trở về trạng thái bình ổn.\n2. **Kỹ thuật neo giữ hiện tại (Grounding):** Đặt hai bàn chân chạm phẳng xuống sàn nhà, cảm nhận độ vững của mặt ghế và cầm chắc cây bút trên tay. Điều này giúp kéo tâm trí rời khỏi những suy nghĩ lo âu về tương lai để quay về thực tại.\n3. **Chiến thuật làm bài từ dễ đến khó:** Dành 3 phút đầu đọc lướt toàn bộ đề, đánh dấu những câu chắc chắn làm được và giải quyết chúng trước. Khi hoàn thành những câu đầu tiên, não bộ tiết ra dopamine giúp em tự tin hơn hẳn cho các câu vận dụng.\n\n### 4. Cách chăm sóc tinh thần giữa các buổi thi\nSau khi rời phòng thi, nếu em còn môn thi tiếp theo, hãy **hạn chế việc đứng tụ tập dò đáp án chi tiết** với bạn bè. Dù làm tốt hay có sai sót, môn thi đó đã khép lại; việc dò đáp án dễ khiến em tiếc nuối hoặc hoang mang, làm mất năng lượng cho môn kế tiếp. Hãy uống một ngụm nước ấm, hít thở sâu và cho phép mình nghỉ ngơi 30 phút trước khi mở tài liệu môn mới.	PUBLISHED	1	cmxdetwu1000aa1o0ptu1mcfa	cmxdetwty0006a1o0q3wbm5fu	2026-12-07 15:13:17.691	2026-12-07 15:13:17.694	2026-12-07 16:35:43.276	\N
cmxdgdm24000ia1x4ujdq45pi	cmxdetwqc0000a1o0eh446ysk	Làm sao để vượt qua áp lực thi cử và kỳ vọng điểm số?	lam-sao-de-vuot-qua-ap-luc-thi-cu	Tâm lý học đường	Khi bài vở chất đống và ánh mắt kỳ vọng của gia đình đè nặng, làm thế nào để giữ một cái đầu lạnh và trái tim bình an?	### 1. Khi việc học biến thành gánh nặng\nTình huống của nhiều học sinh cuối cấp hiện nay rất giống với câu chuyện trong giáo trình tâm lý học đường: ban ngày học kín lịch ở trường, tối về lại đối diện với chồng bài tập dày đặc và ánh mắt giám sát đầy lo âu của cha mẹ. Khi sự mệt mỏi tích tụ, học sinh dễ rơi vào trạng thái mất tập trung, ngồi vào bàn học nhưng đầu óc trống rỗng, hoặc phản ứng cáu gắt khi bị hỏi han về điểm số.\n\n### 2. Kỹ thuật thiết lập mục tiêu thực tế (Chia nhỏ ngọn núi)\nMột trong những nguyên nhân gây kiệt sức là đặt ra mục tiêu quá lớn và mơ hồ (ví dụ: *'Mình phải giỏi toàn diện'*, *'Mình không được phép sai sót'*). Trong tham vấn học đường, kỹ thuật thiết lập mục tiêu hiệu quả đòi hỏi sự **cụ thể, vừa sức và đo lường được**:\n* Chia mục tiêu học kỳ thành mục tiêu tuần, và mục tiêu tuần thành danh sách 3 việc nhỏ trong ngày.\n* Khi hoàn thành từng mục tiêu nhỏ, hãy tự ghi nhận nỗ lực của bản thân thay vì chỉ nhìn vào những phần chưa làm xong.\n\n### 3. Tìm kiếm cách lý giải thay thế cho những điểm số chưa như ý\nCách chúng ta diễn giải một sự kiện quyết định cảm xúc của chúng ta:\n* **Suy nghĩ tiêu cực mặc định:** *"Mình bị điểm kém bài kiểm tra này, chứng tỏ mình kém cỏi và sẽ trượt kỳ thi sắp tới."*\n* **Cách lý giải thay thế tích cực:** *"Điểm số này chỉ là một tấm bản đồ chỉ ra rằng phần kiến thức chương này mình còn hổng. Mình vẫn còn thời gian để nhờ thầy cô hoặc bạn bè giảng lại."*\n\n### 4. Nghệ thuật trò chuyện với cha mẹ về áp lực điểm số\nĐa số cha mẹ thúc ép con cái xuất phát từ sự lo lắng cho tương lai của con nhưng lại chưa biết cách thể hiện phù hợp. Thay vì im lặng chịu đựng hoặc tranh cãi gay gắt, em hãy chọn một thời điểm cả nhà đang thư giãn và mở lời chân thành:\n> *"Bố mẹ ơi, con biết bố mẹ rất lo cho kỳ thi sắp tới của con. Con cũng đang cố gắng hết sức, nhưng lịch học dày đặc dạo này làm con hơi quá tải và mất ngủ. Con rất mong bố mẹ cho con một chút không gian nghỉ ngơi để con giữ sức khỏe ôn thi tốt hơn ạ."*	PUBLISHED	1	cmxdetwu1000aa1o0ptu1mcfa	cmxdetwty0006a1o0q3wbm5fu	2026-12-07 15:56:36.458	2026-12-07 15:56:36.461	2026-12-07 16:35:43.285	\N
cmxdgdm29000ma1x4gnrka8z0	cmxdetwqc0000a1o0eh446ysk	Cách giải quyết mâu thuẫn với bạn bè mà không làm tổn thương nhau	cach-giai-quyet-mau-thuan-voi-ban-be	Tâm lý học đường	Hiểu lầm, giận dỗi hay bất đồng quan điểm là chuyện khó tránh khỏi ở tuổi học trò. Áp dụng 3 bước giao tiếp không phán xét để hàn gắn tình bạn.	### 1. Tránh câu hỏi buộc tội bắt đầu bằng 'Tại sao...?'\nTrong giao tiếp tâm lý, câu hỏi *'Tại sao cậu lại làm như thế?'* thường mang sắc thái chất vấn, khiến đối phương lập tức bật chế độ phòng vệ và dẫn đến tranh cãi gay gắt hơn.\n\n### 2. Sử dụng công thức phản hồi cảm xúc không phán xét\nThay vì dán nhãn hay công kích đối phương (*'Cậu thật vô tâm'*), hãy diễn đạt cảm nhận của bản thân theo cấu trúc: **Sự việc + Cảm xúc của mình + Mong muốn tích cực**:\n> *"Khi thấy cậu về trước mà không nhắn tin, tớ cảm thấy hơi hụt hẫng và lo lắng vì tớ rất trân trọng tình bạn của chúng mình. Chúng mình cùng nói chuyện để hiểu nhau hơn nhé?"*\n\n### 3. Cho nhau khoảng lặng và lắng nghe tích cực\nKhi cả hai đang nóng giận, hãy tạm dừng cuộc tranh luận 15–30 phút để cảm xúc lắng xuống. Khi trò chuyện lại, hãy lắng nghe hết lời của bạn mà không ngắt lời hay vội vàng phán xét.	PUBLISHED	1	cmxdetwu1000aa1o0ptu1mcfa	cmxdetwty0006a1o0q3wbm5fu	2026-12-07 15:56:36.463	2026-12-07 15:56:36.465	2026-12-07 16:35:43.289	\N
cmxdgdm2f000qa1x43ab3osak	cmxdetwqc0000a1o0eh446ysk	Những dấu hiệu cho thấy tâm trí bạn đang lên tiếng cần được hỗ trợ	nhung-dau-hieu-cho-thay-ban-can-duoc-ho-tro	Tâm lý học đường	Đừng đợi đến khi kiệt sức mới chăm sóc bản thân. Nhận biết sớm các tín hiệu cảnh báo từ cơ thể, cảm xúc và hành vi sẽ giúp bạn tìm được sự giúp đỡ kịp thời.	### 1. Những tín hiệu không nên bỏ qua\n* **Về cảm xúc:** Cảm thấy buồn bã, trống rỗng, lo âu hoặc dễ cáu gắt vô cớ kéo dài trên 2 tuần.\n* **Về học tập & nhận thức:** Mất tập trung kéo dài, thành tích học tập giảm sút đột ngột, mất động lực và không còn hứng thú với những sở thích từng yêu thích.\n* **Về cơ thể & sinh hoạt:** Mất ngủ hoặc ngủ quá nhiều, chán ăn, thường xuyên đau đầu, đau bụng không rõ nguyên nhân thực thể.\n* **Về quan hệ xã hội:** Thu mình lại, ngại giao tiếp với bạn bè, cảm thấy bị cô lập hoặc đang chịu đựng hành vi bắt nạt.\n\n### 2. Tìm kiếm sự hỗ trợ là biểu hiện của sự dũng cảm\nKhi nhận thấy những dấu hiệu trên, em không cần phải tự chịu đựng một mình. Hãy chủ động:\n1. Trò chuyện bước đầu với **AI Boxchat** hoặc làm **Thang đo tâm lý** để hiểu rõ hơn trạng thái của mình.\n2. **Đặt lịch tham vấn** (có thể chọn chế độ ẩn danh) để gặp riêng Chuyên viên tâm lý của trường.\n3. Chia sẻ với thầy cô giáo chủ nhiệm hoặc người thân đáng tin cậy. Nếu có suy nghĩ làm hại bản thân, hãy gọi ngay **Tổng đài 111** (miễn phí 24/7).	PUBLISHED	4	cmxdetwu1000aa1o0ptu1mcfa	cmxdetwty0006a1o0q3wbm5fu	2026-12-07 15:56:36.469	2026-12-07 15:56:36.472	2026-12-07 16:35:43.292	\N
cmxdetwue000ea1o04lecueb1	cmxdetwqc0000a1o0eh446ysk	[Bản nháp] Vệ sinh giấc ngủ và sự phục hồi cảm xúc mỗi đêm ở tuổi học trò	draft-sleep-hygiene	Tâm lý học đường	Thiếu ngủ không chỉ làm giảm khả năng tập trung trên lớp mà còn khiến vùng điều tiết cảm xúc dễ bị kích động. Tìm hiểu quy tắc vệ sinh giấc ngủ lành mạnh.	### 1. Mối liên hệ mật thiết giữa giấc ngủ và cảm xúc học đường\nTrong công tác đánh giá tâm lý học đường, rối loạn giấc ngủ (khó vào giấc, thức giấc giữa đêm, thức khuya học bài hoặc dùng điện thoại quá 12h đêm) vừa là nguyên nhân, vừa là tín hiệu cảnh báo sớm của tình trạng căng thẳng và lo âu kéo dài. Khi ngủ không đủ giấc, vùng não điều tiết cảm xúc trở nên nhạy cảm quá mức, khiến học sinh dễ cáu gắt, tủi thân hoặc mất động lực học tập vào ngày hôm sau.\n\n### 2. Nguyên tắc vệ sinh giấc ngủ (Sleep Hygiene) dành cho học sinh\n* **Ngắt kết nối màn hình trước 30–45 phút:** Ánh sáng xanh từ điện thoại, máy tính và các luồng thông tin trên mạng xã hội ức chế hormone gây buồn ngủ, khiến não bộ tiếp tục ở trạng thái hưng phấn dù cơ thể đã mệt mỏi.\n* **Giữ khung giờ thức dậy cố định:** Ngay cả vào cuối tuần, việc duy trì giờ thức dậy không lệch quá 1 tiếng so với ngày thường giúp đồng hồ sinh học ổn định, tránh tình trạng "mệt mỏi đầu tuần".\n* **Ghi chép 'xả suy nghĩ' trước khi lên giường:** Nếu đầu óc còn vướng bận bài vở hay những lo lắng chưa giải quyết xong, hãy viết nhanh 3 gạch đầu dòng ra giấy để não bộ yên tâm rằng công việc đã được ghi nhận và có thể nghỉ ngơi.\n* **Không dùng giường ngủ để học bài hoặc lướt mạng:** Giúp não bộ hình thành phản xạ có điều kiện: cứ lên giường là thư giãn và đi vào giấc ngủ.\n\n### 3. Lưu ý chuyên môn dành cho Chuyên viên tham vấn (Nội bộ)\nKhi tiếp nhận học sinh có điểm số cao ở các mục liên quan đến mất ngủ hoặc sử dụng thiết bị điện tử ban đêm (trên thang đo DASS-21 hoặc IAD-8), chuyên viên cần khai thác thêm bối cảnh gia đình, áp lực bài tập về nhà và thói quen giải tỏa cảm xúc của học sinh trước khi đề xuất kế hoạch hỗ trợ.	DRAFT	1	cmxdetwu1000aa1o0ptu1mcfa	\N	\N	2026-12-07 15:13:17.702	2026-12-07 16:35:43.282	\N
cmxdgdm1d000ga1x4mdyh4kmw	cmxdetwqc0000a1o0eh446ysk	Cách nhận diện và gọi tên cảm xúc: Bước đầu tiên để làm chủ tâm trạng	cach-nhan-dien-va-goi-ten-cam-xuc	Tâm lý học đường	Nhiều khi chúng ta nói 'mình đang khó chịu', nhưng thực chất đằng sau đó là sự hụt hẫng, lo âu hay tủi thân. Học cách gọi tên đúng cảm xúc sẽ giúp nỗi buồn vơi đi một nửa.	### 1. Vì sao học sinh thường khó nói ra cảm xúc thật của mình?\nTrong môi trường học đường, khi gặp chuyện không vui, đa số học sinh có thói quen kể lại rất chi tiết **sự kiện** đã xảy ra (ví dụ: *'Hôm nay bạn A không rủ em đi ăn trưa'*, *'Mẹ lại so sánh điểm của em với bạn B'*), nhưng lại lúng túng khi được hỏi: *'Lúc đó em cảm thấy thế nào?'*. Chúng ta thường dùng những từ chung chung như *"bực mình"*, *"khó chịu"* hoặc *"bình thường"* để che giấu những rung động sâu hơn bên trong.\n\n### 2. Bản đồ phân loại cảm xúc trong tâm lý học\nTheo tài liệu tập huấn kỹ năng tham vấn tâm lý học đường, thế giới cảm xúc của con người rất phong phú và được chia thành 3 nhóm chính:\n* **Nhóm cảm xúc dương tính:** Vui vẻ, hân hoan, hài lòng, tự hào, thanh thản, hào hứng, được tôn trọng, cảm thấy có giá trị.\n* **Nhóm cảm xúc âm tính:** Buồn phiền, hốt hoảng, âu sầu, chán nản, hụt hẫng, bất lực, bức bối, tủi phận, cô đơn, hoang mang, sợ bị từ chối.\n* **Nhóm cảm xúc trung tính:** Hồi hộp, băn khoăn, thấp thỏm, bâng khuâng, ngạc nhiên.\n\n### 3. Nguyên tắc vàng: Cảm xúc không có đúng hay sai\nNhiều bạn tự trách mình vì *"tại sao mình lại yếu đuối thế"*, *"mình không được phép tức giận với bố mẹ"*. Thực tế, cảm xúc chỉ là những tín hiệu tự nhiên báo cho em biết một nhu cầu tinh thần bên trong đang cần được quan tâm. Việc chấp nhận sự tồn tại của cảm xúc tiêu cực mà không phán xét chính là bước đầu tiên để hóa giải nó.\n\n### 4. Bài tập 3 bước thực hành gọi tên cảm xúc mỗi ngày\n1. **Dừng lại và quét cơ thể (30 giây):** Khi thấy tâm trạng xáo trộn, hãy chú ý xem cơ thể đang phản ứng ở đâu (tim đập nhanh, hai vai căng cứng, nghẹn ở cổ họng hay nặng trĩu ở ngực).\n2. **Đào sâu dưới lớp vỏ 'tức giận':** Sự tức giận thường chỉ là phần nổi của tảng băng. Hãy tự hỏi bằng câu hỏi mở: *'Điều gì thực sự nằm dưới cơn giận này? Mình đang cảm thấy tổn thương, bất lực, hay đang sợ bị bỏ rơi?'*\n3. **Hoàn thành công thức phản hồi cảm xúc & ý nghĩa:**\n   > *"Mình đang cảm thấy **[Tên cảm xúc cụ thể]** khi **[Sự việc xảy ra]** bởi vì **[Điều mình mong muốn/coi trọng]**."*\n   \n   *Ví dụ:* *"Mình đang cảm thấy **tủi thân và hụt hẫng** khi cả nhóm đi chơi mà không nhắn tin rủ mình, bởi vì mình rất **trân trọng tình bạn này và muốn được thuộc về nhóm**."*	PUBLISHED	1	cmxdetwu1000aa1o0ptu1mcfa	cmxdetwty0006a1o0q3wbm5fu	2026-12-07 15:56:36.43	2026-12-07 15:56:36.433	2026-12-07 16:35:43.283	\N
cmxdgdm27000ka1x48ibq6c77	cmxdetwqc0000a1o0eh446ysk	Những hiểu lầm thường gặp về Tham vấn tâm lý học đường	nhung-hieu-lam-thuong-gap-ve-tham-van-tam-ly	Tâm lý học đường	Đến phòng tâm lý không có nghĩa là bạn bị 'bệnh' hay yếu đuối. Giải mã nhanh sự thật về 4 nguyên tắc vàng của hoạt động tham vấn tại trường học.	### Hiểu lầm 1: Chỉ người 'có bệnh tâm thần' mới đi gặp chuyên viên tâm lý\n**Sự thật:** Tham vấn tâm lý học đường dành cho **tất cả học sinh đang phát triển bình thường** nhưng gặp những vướng mắc trong học tập, tình bạn, mâu thuẫn gia đình, định hướng nghề nghiệp hoặc khó khăn về cảm xúc.\n\n### Hiểu lầm 2: Chuyên viên tâm lý sẽ mách lại mọi chuyện với giáo viên và phụ huynh\n**Sự thật:** **Bảo mật thông tin** là nguyên tắc sống còn trong tham vấn. Mọi chia sẻ, kết quả trắc nghiệm của em đều được giữ kín tuyệt đối, chỉ ngoại trừ trường hợp khẩn cấp liên quan đến nguy cơ đe dọa an toàn tính mạng của chính em hoặc người khác.\n\n### Hiểu lầm 3: Chuyên viên sẽ dạy bảo và bắt em phải làm theo lời họ\n**Sự thật:** Nhà tham vấn không đứng ở vị thế bề trên để rao giảng đạo đức hay quyết định thay em. Họ tuân thủ nguyên tắc **chấp nhận không phán xét** và **dành quyền tự quyết**, đóng vai trò là người đồng hành giúp em tự nhìn ra tiềm năng và giải pháp của chính mình.\n\n### Hiểu lầm 4: Chỉ cần nói chuyện 1 lần là xong mọi vấn đề\n**Sự thật:** Tham vấn là một tiến trình tương tác từng bước (thường kéo dài 40–50 phút mỗi buổi) để em dần tháo gỡ nút thắt và rèn luyện kỹ năng tự ứng phó bền vững.	PUBLISHED	1	cmxdetwu1000aa1o0ptu1mcfa	cmxdetwty0006a1o0q3wbm5fu	2026-12-07 15:56:36.461	2026-12-07 15:56:36.463	2026-12-07 16:35:43.287	\N
cmxdgdm2b000oa1x481cysjc8	cmxdetwqc0000a1o0eh446ysk	Ngừng so sánh bản thân với người khác: Mỗi người có một múi giờ riêng	ngung-so-sanh-ban-than-voi-nguoi-khac	Tâm lý học đường	Mạng xã hội và bảng điểm dễ khiến chúng ta rơi vào bẫy tự ti. Hãy học cách nhìn nhận lại giá trị độc bản và thế mạnh của chính mình.	### 1. Cái bẫy của 'điểm mù' tâm lý\nTrong tâm lý học, mỗi cá nhân đều tồn tại những 'điểm mù' khiến chúng ta thường phóng đại khuyết điểm của mình và xem nhẹ những nỗ lực của bản thân, trong khi lại chỉ nhìn thấy ánh hào quang bên ngoài hoặc những khoảnh khắc thành công nhất của người khác trên mạng xã hội.\n\n### 2. Chấp nhận bản thân như một chỉnh thể\nMỗi người đều là một cá thể độc lập với cả ưu điểm lẫn mặt hạn chế. Yêu thương bản thân không phải là ảo tưởng mình hoàn hảo, mà là tôn trọng giá trị riêng của mình ngay ở hiện tại và tin tưởng rằng bản thân luôn có tiềm năng phát triển.\n\n### 3. Ba thói quen nhỏ củng cố lòng tự trọng mỗi ngày\n* **So sánh dọc thay vì so sánh ngang:** Chỉ so sánh em của hôm nay với chính em của ngày hôm qua xem mình đã kiên nhẫn hơn, hiểu bản thân hơn ở điểm nào.\n* **Ghi nhận 3 nỗ lực nhỏ mỗi tuần:** Viết lại 3 điều em đã cố gắng (không nhất thiết phải là điểm số, có thể là việc em đã lắng nghe một người bạn hoặc hoàn thành một thói quen tốt).\n* **Thanh lọc không gian mạng xã hội:** Tạm ẩn hoặc giảm theo dõi những tài khoản khiến em luôn cảm thấy tự ti, áp lực về ngoại hình hay thành tích.	PUBLISHED	1	cmxdetwu1000aa1o0ptu1mcfa	cmxdetwty0006a1o0q3wbm5fu	2026-12-07 15:56:36.466	2026-12-07 15:56:36.468	2026-12-07 16:35:43.29	\N
\.


--
-- Data for Name: Notification; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public."Notification" (id, "schoolId", "recipientId", "templateCode", status, "createdAt") FROM stdin;
\.


--
-- Data for Name: RefreshToken; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public."RefreshToken" (id, "userId", "tokenHash", "expiresAt", "revokedAt", "rotatedAt", "createdAt") FROM stdin;
cmxdeve190001a1zoubirls70	cmxdetwtn0002a1o07otwz4gf	992cc648000bedbb62403002826f25c3ae1abb65caefe61dd17ff9f774d4b736	2026-12-14 15:14:26.635	\N	\N	2026-12-07 15:14:26.637
cmxdewbmo0003a1zolgjua91k	cmxdetwtn0002a1o07otwz4gf	5bd3124dd468994b94d9257a50bf1316981a0d82efa2a27992789d90aa2036bd	2026-12-14 15:15:10.174	\N	\N	2026-12-07 15:15:10.177
cmxdf349u0001a1scolz2s3gs	cmxdetwtn0002a1o07otwz4gf	9db6461521cd7cfb726e6f77aee64d1938515e18cdb3f6e1a53f280993ab090e	2026-12-14 15:20:27.224	\N	\N	2026-12-07 15:20:27.23
cmxdf3muk0003a1sc4vy5wlq0	cmxdetwtn0002a1o07otwz4gf	0cbe5263d37b7e049b7b10b7c0925e0ea88bc2afa936fb494e93486ea6797999	2026-12-14 15:20:51.303	\N	\N	2026-12-07 15:20:51.308
cmxdfa23j0001a1m0slbj75uc	cmxdetwtn0002a1o07otwz4gf	403e74f3c9886063793f6cb6b12de82a90327aa7e1f191af0b94ccc751535bb7	2026-12-14 15:25:50.993	\N	\N	2026-12-07 15:25:51.005
cmxdh2zbv0001a13c94a6zhtc	cmxdetwu1000aa1o0ptu1mcfa	aec92efb719d50b06bffac38102f5758e3f7eb1afa4a00116405833ad082bbf1	2026-12-14 16:16:20.05	\N	\N	2026-12-07 16:16:20.053
cmxdh4q8d0003a13cyj8ydufa	cmxdetwu1000aa1o0ptu1mcfa	6bd170e05a6bb1ddb86e80188dc771c064a2ef2e73f6b1de368d22de8ce432fd	2026-12-14 16:17:41.571	\N	\N	2026-12-07 16:17:41.581
cmxdh4zb30005a13c3ccaoe4m	cmxdetwtn0002a1o07otwz4gf	cd27c7adbd9d898e24790d468dd4deadae6d643f504c401a5ca9ca879617789e	2026-12-14 16:17:53.333	\N	\N	2026-12-07 16:17:53.343
cmxdh5i2x0007a13caabqa4o1	cmxdetwu1000aa1o0ptu1mcfa	a67151841dc10e79eebf8a04570781df2a549f1f4814426070ac991ea348843a	2026-12-14 16:18:17.662	\N	\N	2026-12-07 16:18:17.673
cmxdhi4w90009a13cohibglpt	cmxdetwtn0002a1o07otwz4gf	b90eb7793dbd025d74ee2c239bd35aecfbd2208f505880d81e80faf16872e810	2026-12-14 16:28:07.112	\N	\N	2026-12-07 16:28:07.113
cmxdhqlky000ba13ckj8f03j4	cmxdetwtn0002a1o07otwz4gf	a6e03c60d18beec38043a651118fb6ffc4d93d9a291b5ea7dd951e98bf104eaa	2026-12-14 16:34:41.981	\N	\N	2026-12-07 16:34:41.986
cmxdhsc8x000da13cafuz92qw	cmxdetwtn0002a1o07otwz4gf	b19382c21de0b1193a8e5c5e723732f2152799328c7fa7188859bfd5103f8ae9	2026-12-14 16:36:03.2	\N	\N	2026-12-07 16:36:03.201
cmxdhx5uz000fa13cv7p78j1b	cmxdetwtn0002a1o07otwz4gf	ebd025025aa9ed8cd1e885270b0ba450a07708753f125f883470ae9f14c8904a	2026-12-14 16:39:48.201	\N	\N	2026-12-07 16:39:48.204
cmxdhxo09000ha13cun9qighl	cmxdetwtn0002a1o07otwz4gf	cd950892eed7e5ea1a8bfa8fb67fc2ffe153eeece92fb153f447c37805510153	2026-12-14 16:40:11.72	\N	\N	2026-12-07 16:40:11.722
cmxdi2gp10001a12sp6k4t06x	cmxdetwtn0002a1o07otwz4gf	5137bb4ae101ea1d8178b4a08a9345effc6b2720a2d7788acadf159e67f52df5	2026-12-14 16:43:55.523	\N	\N	2026-12-07 16:43:55.525
\.


--
-- Data for Name: SafetyEvent; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public."SafetyEvent" (id, "schoolId", "userId", state, source, escalated, "createdAt") FROM stdin;
cmxdfa5pj0003a1m0cszc5n5y	cmxdetwqc0000a1o0eh446ysk	cmxdetwtn0002a1o07otwz4gf	NEEDS_SUPPORT	CHAT	f	2026-12-07 15:25:55.688
\.


--
-- Data for Name: School; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public."School" (id, code, name, timezone, status, "createdAt", "updatedAt") FROM stdin;
cmxdetwqc0000a1o0eh446ysk	DEMO-HS-01	Demo High School 01	Asia/Ho_Chi_Minh	ACTIVE	2026-12-07 15:13:17.556	2026-12-07 15:13:17.556
\.


--
-- Data for Name: User; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public."User" (id, "schoolId", username, "displayName", "passwordHash", role, "gradeClass", status, "createdAt", "updatedAt") FROM stdin;
cmxdetwtn0002a1o07otwz4gf	cmxdetwqc0000a1o0eh446ysk	student1	Demo Student	$argon2id$v=19$m=65536,t=3,p=4$59MdSgBCY6mwVe1RtRwZoQ$Nd71tRhxvgr6ycVZbXv4hVyHr9IIrbOWQ6rtMTUqicA	STUDENT	10A1	ACTIVE	2026-12-07 15:13:17.672	2026-12-07 15:13:17.672
cmxdetwtv0004a1o0gyzhqwuo	cmxdetwqc0000a1o0eh446ysk	teacher1	Demo Teacher	$argon2id$v=19$m=65536,t=3,p=4$59MdSgBCY6mwVe1RtRwZoQ$Nd71tRhxvgr6ycVZbXv4hVyHr9IIrbOWQ6rtMTUqicA	TEACHER	\N	ACTIVE	2026-12-07 15:13:17.683	2026-12-07 15:13:17.683
cmxdetwty0006a1o0q3wbm5fu	cmxdetwqc0000a1o0eh446ysk	counselor1	Demo Counselor	$argon2id$v=19$m=65536,t=3,p=4$59MdSgBCY6mwVe1RtRwZoQ$Nd71tRhxvgr6ycVZbXv4hVyHr9IIrbOWQ6rtMTUqicA	COUNSELOR	\N	ACTIVE	2026-12-07 15:13:17.686	2026-12-07 15:13:17.686
cmxdetwtz0008a1o0l5te5ujb	cmxdetwqc0000a1o0eh446ysk	principal1	Demo Principal	$argon2id$v=19$m=65536,t=3,p=4$59MdSgBCY6mwVe1RtRwZoQ$Nd71tRhxvgr6ycVZbXv4hVyHr9IIrbOWQ6rtMTUqicA	PRINCIPAL	\N	ACTIVE	2026-12-07 15:13:17.688	2026-12-07 15:13:17.688
cmxdetwu1000aa1o0ptu1mcfa	cmxdetwqc0000a1o0eh446ysk	admin1	Demo Admin	$argon2id$v=19$m=65536,t=3,p=4$59MdSgBCY6mwVe1RtRwZoQ$Nd71tRhxvgr6ycVZbXv4hVyHr9IIrbOWQ6rtMTUqicA	ADMIN	\N	ACTIVE	2026-12-07 15:13:17.69	2026-12-07 15:13:17.69
\.


--
-- Data for Name: _prisma_migrations; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public._prisma_migrations (id, checksum, finished_at, migration_name, logs, rolled_back_at, started_at, applied_steps_count) FROM stdin;
9dbdda69-54f1-4f89-aa26-1203eb121922	965a1d39c3d01c07e271f38372832284a6936c2234499e43c3ea302b8eab053d	2026-12-07 22:13:15.378303+07	20261207151315_init	\N	\N	2026-12-07 22:13:15.308397+07	1
c76450c7-2cfe-4596-bd49-1f14e0960c52	2c3a13e6a87e52a06d10a0f6bf4f3286e002c624a96e895e137c0920ea22da4d	2026-12-07 22:18:13.812114+07	20261207151813_sprint2_3	\N	\N	2026-12-07 22:18:13.702849+07	1
b3b07a06-8f18-4fdb-aae6-dbf15169cf4a	9bf584d8a06fee667fdc6cb97d9c981745047e166ad7c3eed09efe67344fc15d	2026-12-07 22:21:13.308048+07	20261207152113_sprint4	\N	\N	2026-12-07 22:21:13.176995+07	1
6973c0b8-fe71-4b50-9ecb-324d25d2e1ec	a44cb0ea6f63da3a44b5db7157e56ec81d953c92629dd086368cd5ed0bd108a9	2026-12-07 23:13:38.051768+07	20261207161338_add_article_cover_image	\N	\N	2026-12-07 23:13:38.036388+07	1
\.


--
-- Name: AppointmentEvent AppointmentEvent_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."AppointmentEvent"
    ADD CONSTRAINT "AppointmentEvent_pkey" PRIMARY KEY (id);


--
-- Name: Appointment Appointment_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Appointment"
    ADD CONSTRAINT "Appointment_pkey" PRIMARY KEY (id);


--
-- Name: AssessmentAnswer AssessmentAnswer_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."AssessmentAnswer"
    ADD CONSTRAINT "AssessmentAnswer_pkey" PRIMARY KEY (id);


--
-- Name: AssessmentDefinition AssessmentDefinition_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."AssessmentDefinition"
    ADD CONSTRAINT "AssessmentDefinition_pkey" PRIMARY KEY (id);


--
-- Name: AssessmentOption AssessmentOption_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."AssessmentOption"
    ADD CONSTRAINT "AssessmentOption_pkey" PRIMARY KEY (id);


--
-- Name: AssessmentQuestion AssessmentQuestion_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."AssessmentQuestion"
    ADD CONSTRAINT "AssessmentQuestion_pkey" PRIMARY KEY (id);


--
-- Name: AssessmentResult AssessmentResult_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."AssessmentResult"
    ADD CONSTRAINT "AssessmentResult_pkey" PRIMARY KEY (id);


--
-- Name: AssessmentSession AssessmentSession_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."AssessmentSession"
    ADD CONSTRAINT "AssessmentSession_pkey" PRIMARY KEY (id);


--
-- Name: AssessmentVersion AssessmentVersion_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."AssessmentVersion"
    ADD CONSTRAINT "AssessmentVersion_pkey" PRIMARY KEY (id);


--
-- Name: AuditEvent AuditEvent_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."AuditEvent"
    ADD CONSTRAINT "AuditEvent_pkey" PRIMARY KEY (id);


--
-- Name: CounselorAvailability CounselorAvailability_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."CounselorAvailability"
    ADD CONSTRAINT "CounselorAvailability_pkey" PRIMARY KEY (id);


--
-- Name: KnowledgeArticle KnowledgeArticle_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."KnowledgeArticle"
    ADD CONSTRAINT "KnowledgeArticle_pkey" PRIMARY KEY (id);


--
-- Name: Notification Notification_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Notification"
    ADD CONSTRAINT "Notification_pkey" PRIMARY KEY (id);


--
-- Name: RefreshToken RefreshToken_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."RefreshToken"
    ADD CONSTRAINT "RefreshToken_pkey" PRIMARY KEY (id);


--
-- Name: SafetyEvent SafetyEvent_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."SafetyEvent"
    ADD CONSTRAINT "SafetyEvent_pkey" PRIMARY KEY (id);


--
-- Name: School School_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."School"
    ADD CONSTRAINT "School_pkey" PRIMARY KEY (id);


--
-- Name: User User_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."User"
    ADD CONSTRAINT "User_pkey" PRIMARY KEY (id);


--
-- Name: _prisma_migrations _prisma_migrations_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._prisma_migrations
    ADD CONSTRAINT _prisma_migrations_pkey PRIMARY KEY (id);


--
-- Name: Appointment_availabilityId_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "Appointment_availabilityId_key" ON public."Appointment" USING btree ("availabilityId");


--
-- Name: Appointment_schoolId_counselorId_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "Appointment_schoolId_counselorId_idx" ON public."Appointment" USING btree ("schoolId", "counselorId");


--
-- Name: Appointment_schoolId_studentId_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "Appointment_schoolId_studentId_idx" ON public."Appointment" USING btree ("schoolId", "studentId");


--
-- Name: AssessmentAnswer_sessionId_questionId_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "AssessmentAnswer_sessionId_questionId_key" ON public."AssessmentAnswer" USING btree ("sessionId", "questionId");


--
-- Name: AssessmentDefinition_schoolId_code_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "AssessmentDefinition_schoolId_code_key" ON public."AssessmentDefinition" USING btree ("schoolId", code);


--
-- Name: AssessmentQuestion_versionId_orderIndex_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "AssessmentQuestion_versionId_orderIndex_idx" ON public."AssessmentQuestion" USING btree ("versionId", "orderIndex");


--
-- Name: AssessmentResult_sessionId_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "AssessmentResult_sessionId_key" ON public."AssessmentResult" USING btree ("sessionId");


--
-- Name: AssessmentSession_schoolId_studentId_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "AssessmentSession_schoolId_studentId_idx" ON public."AssessmentSession" USING btree ("schoolId", "studentId");


--
-- Name: AssessmentVersion_definitionId_versionNumber_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "AssessmentVersion_definitionId_versionNumber_key" ON public."AssessmentVersion" USING btree ("definitionId", "versionNumber");


--
-- Name: AuditEvent_schoolId_createdAt_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "AuditEvent_schoolId_createdAt_idx" ON public."AuditEvent" USING btree ("schoolId", "createdAt");


--
-- Name: CounselorAvailability_schoolId_startAt_isBooked_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "CounselorAvailability_schoolId_startAt_isBooked_idx" ON public."CounselorAvailability" USING btree ("schoolId", "startAt", "isBooked");


--
-- Name: KnowledgeArticle_schoolId_slug_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "KnowledgeArticle_schoolId_slug_key" ON public."KnowledgeArticle" USING btree ("schoolId", slug);


--
-- Name: KnowledgeArticle_schoolId_status_category_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "KnowledgeArticle_schoolId_status_category_idx" ON public."KnowledgeArticle" USING btree ("schoolId", status, category);


--
-- Name: Notification_schoolId_recipientId_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "Notification_schoolId_recipientId_idx" ON public."Notification" USING btree ("schoolId", "recipientId");


--
-- Name: RefreshToken_tokenHash_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "RefreshToken_tokenHash_key" ON public."RefreshToken" USING btree ("tokenHash");


--
-- Name: RefreshToken_userId_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "RefreshToken_userId_idx" ON public."RefreshToken" USING btree ("userId");


--
-- Name: SafetyEvent_schoolId_createdAt_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "SafetyEvent_schoolId_createdAt_idx" ON public."SafetyEvent" USING btree ("schoolId", "createdAt");


--
-- Name: School_code_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "School_code_key" ON public."School" USING btree (code);


--
-- Name: User_schoolId_role_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "User_schoolId_role_idx" ON public."User" USING btree ("schoolId", role);


--
-- Name: User_schoolId_username_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "User_schoolId_username_key" ON public."User" USING btree ("schoolId", username);


--
-- Name: AppointmentEvent AppointmentEvent_appointmentId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."AppointmentEvent"
    ADD CONSTRAINT "AppointmentEvent_appointmentId_fkey" FOREIGN KEY ("appointmentId") REFERENCES public."Appointment"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: Appointment Appointment_availabilityId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Appointment"
    ADD CONSTRAINT "Appointment_availabilityId_fkey" FOREIGN KEY ("availabilityId") REFERENCES public."CounselorAvailability"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: Appointment Appointment_counselorId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Appointment"
    ADD CONSTRAINT "Appointment_counselorId_fkey" FOREIGN KEY ("counselorId") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: Appointment Appointment_schoolId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Appointment"
    ADD CONSTRAINT "Appointment_schoolId_fkey" FOREIGN KEY ("schoolId") REFERENCES public."School"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: Appointment Appointment_studentId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Appointment"
    ADD CONSTRAINT "Appointment_studentId_fkey" FOREIGN KEY ("studentId") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: AssessmentAnswer AssessmentAnswer_optionId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."AssessmentAnswer"
    ADD CONSTRAINT "AssessmentAnswer_optionId_fkey" FOREIGN KEY ("optionId") REFERENCES public."AssessmentOption"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: AssessmentAnswer AssessmentAnswer_questionId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."AssessmentAnswer"
    ADD CONSTRAINT "AssessmentAnswer_questionId_fkey" FOREIGN KEY ("questionId") REFERENCES public."AssessmentQuestion"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: AssessmentAnswer AssessmentAnswer_sessionId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."AssessmentAnswer"
    ADD CONSTRAINT "AssessmentAnswer_sessionId_fkey" FOREIGN KEY ("sessionId") REFERENCES public."AssessmentSession"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: AssessmentDefinition AssessmentDefinition_schoolId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."AssessmentDefinition"
    ADD CONSTRAINT "AssessmentDefinition_schoolId_fkey" FOREIGN KEY ("schoolId") REFERENCES public."School"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: AssessmentOption AssessmentOption_questionId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."AssessmentOption"
    ADD CONSTRAINT "AssessmentOption_questionId_fkey" FOREIGN KEY ("questionId") REFERENCES public."AssessmentQuestion"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: AssessmentQuestion AssessmentQuestion_versionId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."AssessmentQuestion"
    ADD CONSTRAINT "AssessmentQuestion_versionId_fkey" FOREIGN KEY ("versionId") REFERENCES public."AssessmentVersion"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: AssessmentResult AssessmentResult_sessionId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."AssessmentResult"
    ADD CONSTRAINT "AssessmentResult_sessionId_fkey" FOREIGN KEY ("sessionId") REFERENCES public."AssessmentSession"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: AssessmentSession AssessmentSession_schoolId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."AssessmentSession"
    ADD CONSTRAINT "AssessmentSession_schoolId_fkey" FOREIGN KEY ("schoolId") REFERENCES public."School"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: AssessmentSession AssessmentSession_studentId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."AssessmentSession"
    ADD CONSTRAINT "AssessmentSession_studentId_fkey" FOREIGN KEY ("studentId") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: AssessmentSession AssessmentSession_versionId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."AssessmentSession"
    ADD CONSTRAINT "AssessmentSession_versionId_fkey" FOREIGN KEY ("versionId") REFERENCES public."AssessmentVersion"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: AssessmentVersion AssessmentVersion_definitionId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."AssessmentVersion"
    ADD CONSTRAINT "AssessmentVersion_definitionId_fkey" FOREIGN KEY ("definitionId") REFERENCES public."AssessmentDefinition"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: AuditEvent AuditEvent_actorId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."AuditEvent"
    ADD CONSTRAINT "AuditEvent_actorId_fkey" FOREIGN KEY ("actorId") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: AuditEvent AuditEvent_schoolId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."AuditEvent"
    ADD CONSTRAINT "AuditEvent_schoolId_fkey" FOREIGN KEY ("schoolId") REFERENCES public."School"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: CounselorAvailability CounselorAvailability_counselorId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."CounselorAvailability"
    ADD CONSTRAINT "CounselorAvailability_counselorId_fkey" FOREIGN KEY ("counselorId") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: CounselorAvailability CounselorAvailability_schoolId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."CounselorAvailability"
    ADD CONSTRAINT "CounselorAvailability_schoolId_fkey" FOREIGN KEY ("schoolId") REFERENCES public."School"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: KnowledgeArticle KnowledgeArticle_approverId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."KnowledgeArticle"
    ADD CONSTRAINT "KnowledgeArticle_approverId_fkey" FOREIGN KEY ("approverId") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: KnowledgeArticle KnowledgeArticle_authorId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."KnowledgeArticle"
    ADD CONSTRAINT "KnowledgeArticle_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: KnowledgeArticle KnowledgeArticle_schoolId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."KnowledgeArticle"
    ADD CONSTRAINT "KnowledgeArticle_schoolId_fkey" FOREIGN KEY ("schoolId") REFERENCES public."School"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: Notification Notification_recipientId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Notification"
    ADD CONSTRAINT "Notification_recipientId_fkey" FOREIGN KEY ("recipientId") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: Notification Notification_schoolId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Notification"
    ADD CONSTRAINT "Notification_schoolId_fkey" FOREIGN KEY ("schoolId") REFERENCES public."School"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: RefreshToken RefreshToken_userId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."RefreshToken"
    ADD CONSTRAINT "RefreshToken_userId_fkey" FOREIGN KEY ("userId") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: SafetyEvent SafetyEvent_schoolId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."SafetyEvent"
    ADD CONSTRAINT "SafetyEvent_schoolId_fkey" FOREIGN KEY ("schoolId") REFERENCES public."School"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: SafetyEvent SafetyEvent_userId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."SafetyEvent"
    ADD CONSTRAINT "SafetyEvent_userId_fkey" FOREIGN KEY ("userId") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: User User_schoolId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."User"
    ADD CONSTRAINT "User_schoolId_fkey" FOREIGN KEY ("schoolId") REFERENCES public."School"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- PostgreSQL database dump complete
--

\unrestrict Y5eiM1RaHIDIJZSwZr9D1pzjNZnEgczrDhN0Nw1ybMCLJexCpKKcgXY53cvy3WC

