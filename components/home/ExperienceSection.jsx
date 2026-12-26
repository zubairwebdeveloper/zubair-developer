import { getPublishedExperience } from "@/services/experience.service";
import { ExperienceTimeline } from "@/components/experience/ExperienceTimeline";
import { ExperienceSectionClient } from "@/components/home/ExperienceSectionClient";

// Server component: experience entries yahin se fetch hoti hain (experience page wali hi service).
// Home page mein pehle ki tarah <ExperienceSection /> likhna kafi hai, koi prop nahi chahiye.
export async function ExperienceSection() {
  let entries = [];
  let hasError = false;

  try {
    const result = await getPublishedExperience();
    entries = Array.isArray(result) ? result : [];
  } catch (error) {
    console.error("[home/experience] Failed to load entries:", error);
    hasError = true;
  }

  return (
    <ExperienceSectionClient hasError={hasError}>
      {entries.length > 0 ? <ExperienceTimeline entries={entries} /> : null}
    </ExperienceSectionClient>
  );
}
