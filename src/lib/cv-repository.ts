import { initialCVData } from "@/data/cv-data";
import { getPool, isDatabaseConfigured } from "@/lib/db";
import type {
  ContactPayload,
  CVData,
  Education,
  Experience,
  Profile,
  Project,
  ProjectCategory,
  SkillGroup,
} from "@/types/cv";

export interface CVDataResult {
  data: CVData;
  source: "postgresql" | "local-fallback";
}

export async function getCVData(): Promise<CVDataResult> {
  const pool = getPool();
  if (!pool) {
    return { data: initialCVData, source: "local-fallback" };
  }

  try {
    const [profileRes, expRes, projRes, skillRes, eduRes] = await Promise.all([
      pool.query("SELECT * FROM profile ORDER BY updated_at DESC LIMIT 1"),
      pool.query("SELECT * FROM experiences ORDER BY sort_order ASC, created_at DESC"),
      pool.query("SELECT * FROM projects ORDER BY sort_order ASC, created_at DESC"),
      pool.query("SELECT * FROM skill_groups ORDER BY sort_order ASC"),
      pool.query("SELECT * FROM education ORDER BY sort_order ASC"),
    ]);

    if (profileRes.rows.length === 0) {
      return { data: initialCVData, source: "local-fallback" };
    }

    const row = profileRes.rows[0];
    const profile: Profile = {
      fullName: row.full_name,
      headline: row.headline,
      summary: row.summary,
      location: row.location,
      email: row.email,
      availability: row.availability,
      githubUrl: row.github_url ?? undefined,
      linkedinUrl: row.linkedin_url ?? undefined,
      websiteUrl: row.website_url ?? undefined,
      cvPdfUrl: row.cv_pdf_url ?? undefined,
    };

    const experiences: Experience[] = expRes.rows.map((r) => ({
      id: r.id,
      role: r.role,
      company: r.company,
      period: r.period,
      location: r.location ?? undefined,
      description: r.description,
      highlights: r.highlights ?? [],
      technologies: r.technologies ?? [],
    }));

    const projects: Project[] = projRes.rows.map((r) => ({
      id: r.id,
      slug: r.slug,
      title: r.title,
      tagline: r.tagline,
      description: r.description,
      category: r.category as ProjectCategory,
      status: r.status,
      technologies: r.technologies ?? [],
      highlights: r.highlights ?? [],
      repoUrl: r.repo_url ?? undefined,
      liveUrl: r.live_url ?? undefined,
      featured: Boolean(r.featured),
    }));

    const skillGroups: SkillGroup[] = skillRes.rows.map((r) => ({
      id: r.id,
      category: r.category,
      skills: r.skills ?? [],
    }));

    const education: Education[] = eduRes.rows.map((r) => ({
      id: r.id,
      degree: r.degree,
      institution: r.institution,
      period: r.period,
      details: r.details ?? undefined,
    }));

    return {
      data: {
        profile,
        experiences: experiences.length > 0 ? experiences : initialCVData.experiences,
        projects: projects.length > 0 ? projects : initialCVData.projects,
        skillGroups: skillGroups.length > 0 ? skillGroups : initialCVData.skillGroups,
        education: education.length > 0 ? education : initialCVData.education,
      },
      source: "postgresql",
    };
  } catch (error) {
    console.warn("[cv-repository] Fallback a datos locales:", error);
    return { data: initialCVData, source: "local-fallback" };
  }
}

export async function saveContactMessage(
  payload: ContactPayload
): Promise<{ storedInDatabase: boolean }> {
  const pool = getPool();
  if (!pool || !isDatabaseConfigured()) {
    return { storedInDatabase: false };
  }

  try {
    await pool.query(
      `INSERT INTO contact_messages (name, email, subject, message)
       VALUES ($1, $2, $3, $4)`,
      [payload.name, payload.email, payload.subject, payload.message]
    );
    return { storedInDatabase: true };
  } catch (error) {
    console.warn("[cv-repository] No se pudo guardar mensaje en PostgreSQL:", error);
    return { storedInDatabase: false };
  }
}
