import { Document, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import { Children, type ReactNode } from "react";
import { shippedProjects } from "../data/cv.ts";
import { certifications, education, publishedRoles } from "../data/experience.ts";
import { site } from "../data/site.ts";
import { monthYear } from "../lib/dates.ts";
import { skillGroups } from "../data/skills.ts";

// Built-in PDF fonts keep the file small and the text extractable by ATS parsers.
const ink = "#1c1915";
const muted = "#5c564c";
const line = "#ddd6c8";

const styles = StyleSheet.create({
  page: {
    paddingTop: 44,
    paddingBottom: 48,
    paddingHorizontal: 48,
    fontFamily: "Helvetica",
    fontSize: 9.5,
    lineHeight: 1.45,
    color: ink,
  },
  name: { fontFamily: "Times-Roman", fontSize: 26, lineHeight: 1.1 },
  role: { marginTop: 4, fontSize: 11, color: muted },
  contacts: { marginTop: 8, flexDirection: "row", flexWrap: "wrap", color: muted },
  contactItem: { marginRight: 12 },
  section: { marginTop: 12 },
  sectionTitle: {
    // No letter spacing: spaced capitals extract as "S U M M A R Y" in ATS parsers.
    fontSize: 8.5,
    fontFamily: "Helvetica-Bold",
    textTransform: "uppercase",
    color: muted,
    paddingBottom: 4,
    borderBottomWidth: 0.75,
    borderBottomColor: line,
    marginBottom: 6,
  },
  entry: { marginBottom: 8 },
  entryHeader: { flexDirection: "row", justifyContent: "space-between" },
  entryTitle: { fontFamily: "Helvetica-Bold", fontSize: 10.5 },
  entryMeta: { color: muted },
  bullet: { flexDirection: "row", marginTop: 2 },
  bulletMark: { width: 10, color: muted },
  bulletText: { flex: 1 },
  tech: { marginTop: 3, color: muted },
  skillRow: { flexDirection: "row", marginBottom: 3 },
  skillLabel: { width: 120, fontFamily: "Helvetica-Bold" },
  skillItems: { flex: 1 },
  certRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 3 },
  certName: { flex: 1, marginRight: 12 },
});

function Section({ title, children }: { title: string; children: ReactNode }) {
  // The title and the first entry share an unbreakable block, so a title never
  // sits alone at the bottom of a page with its content on the next one.
  const [first, ...rest] = Children.toArray(children);
  return (
    <View style={styles.section}>
      <View wrap={false}>
        <Text style={styles.sectionTitle}>{title}</Text>
        {first}
      </View>
      {rest}
    </View>
  );
}

function Bullets({ items }: { items: string[] }) {
  return items.map((item) => (
    <View key={item} style={styles.bullet} wrap={false}>
      <Text style={styles.bulletMark}>–</Text>
      <Text style={styles.bulletText}>{item}</Text>
    </View>
  ));
}

function stripScheme(url: string): string {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

/** The CV, rendered from the same src/data files as the site. */
export function CvDocument() {
  const roles = publishedRoles();
  const work = shippedProjects();
  const contacts = [
    site.email,
    site.linkedin ? stripScheme(site.linkedin) : null,
    stripScheme(site.github),
    stripScheme(site.url),
  ].filter((contact) => contact !== null);

  return (
    <Document
      title={`${site.fullName} — CV`}
      author={site.fullName}
      subject={site.role}
      keywords={skillGroups.flatMap((group) => group.items).join(", ")}
      language="en"
    >
      <Page size="A4" style={styles.page}>
        <Text style={styles.name}>{site.fullName}</Text>
        <Text style={styles.role}>
          {site.role} · {site.location} · {site.yearsLabel}
        </Text>
        <View style={styles.contacts}>
          {contacts.map((contact) => (
            <Text key={contact} style={styles.contactItem}>
              {contact}
            </Text>
          ))}
        </View>

        <Section title="Summary">
          <Text>
            {site.headline} {site.summary}
          </Text>
        </Section>

        {roles.length > 0 ? (
          <Section title="Experience">
            {roles.map((role) => (
              <View key={role.id} style={styles.entry}>
                <View style={styles.entryHeader} wrap={false}>
                  <Text style={styles.entryTitle}>
                    {role.position} · {role.company}
                  </Text>
                  <Text style={styles.entryMeta}>{role.period}</Text>
                </View>
                {role.location ? <Text style={styles.entryMeta}>{role.location}</Text> : null}
                {role.description ? <Text>{role.description}</Text> : null}
                <Bullets items={[...role.achievements, ...role.responsibilities]} />
                {role.technologies.length > 0 ? (
                  <Text style={styles.tech}>{role.technologies.join(" · ")}</Text>
                ) : null}
              </View>
            ))}
          </Section>
        ) : null}

        {work.length > 0 ? (
          <Section title="Selected work">
            {work.map((project) => (
              <View key={project.id} style={styles.entry}>
                <View style={styles.entryHeader} wrap={false}>
                  <Text style={styles.entryTitle}>{project.name}</Text>
                  <Text style={styles.entryMeta}>{project.statusLabel}</Text>
                </View>
                <Text>{project.summary}</Text>
                {/* Outcomes only: MVP feature lists stay on the site, which keeps the CV to two pages. */}
                {project.status === "live" ? <Bullets items={project.achievements} /> : null}
                {project.technologies.length > 0 ? (
                  <Text style={styles.tech}>{project.technologies.join(" · ")}</Text>
                ) : null}
                {project.url ? (
                  <Text>{stripScheme(project.url)}</Text>
                ) : null}
              </View>
            ))}
          </Section>
        ) : null}

        <Section title="Skills">
          {skillGroups.map((group) => (
            <View key={group.id} style={styles.skillRow} wrap={false}>
              <Text style={styles.skillLabel}>{group.label}</Text>
              <Text style={styles.skillItems}>{group.items.join(", ")}</Text>
            </View>
          ))}
          <View style={styles.skillRow} wrap={false}>
            <Text style={styles.skillLabel}>Languages</Text>
            <Text style={styles.skillItems}>
              {site.languages.map((language) => `${language.name} — ${language.level}`).join(", ")}
            </Text>
          </View>
        </Section>

        {education.length > 0 ? (
          <Section title="Education">
            {education.map((item) => (
              <View key={item.id} style={styles.entry} wrap={false}>
                <View style={styles.entryHeader}>
                  <Text style={styles.entryTitle}>{item.institution}</Text>
                  <Text style={styles.entryMeta}>{item.period}</Text>
                </View>
                <Text>{item.degree}</Text>
              </View>
            ))}
          </Section>
        ) : null}

        {certifications.length > 0 ? (
          <Section title="Certifications">
            {certifications.map((item) => (
              <View key={item.id} style={styles.certRow} wrap={false}>
                <Text style={styles.certName}>
                  {item.name} — {item.issuer}
                </Text>
                <Text style={styles.entryMeta}>{monthYear(item.completed)}</Text>
              </View>
            ))}
          </Section>
        ) : null}
      </Page>
    </Document>
  );
}
