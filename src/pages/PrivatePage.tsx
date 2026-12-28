// src/pages/PrivatePage.tsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../api/apiClient";
import { appToast } from "../components/common/AppToaster";
import { FullScreenLoader } from "../components/common/FullScreenLoader";
import { Navbar } from "../components/common/Navbar";
import { Footer } from "../components/common/Footer";
import { PrivateHero } from "../components/private/PrivateHero";
import { AboutSection } from "../components/private/AboutSection";
import { SkillsPlayground } from "../components/private/SkillsPlayground";
import { EducationSection } from "../components/private/EducationSection";
import { ProjectsSection } from "../components/private/ProjectsSection";
import { CertificationsSection } from "../components/private/CertificationsSection";
import { CreativeSection } from "../components/private/CreativeSection";
import { ContactSection } from "../components/private/ContactSection";

const SKILLS = [
  "Java",
  "Spring Boot",
  "MySQL",
  "Python",
  "SQL",
  "HTML / CSS",
  "JavaScript",
  "React",
  "Git & GitHub",
  "Docker",
  "Networking",
  "Linux Basics",
];

const EDUCATION = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Sikkim Manipal University · 2024–2026 · CGPA 8.825/10",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Utkal University · 2019–2022 · CGPA 7.62/10",
  },
  {
    degree: "Higher Secondary",
    institution: "Prakruti Science College · CHSE Odisha · 2017–2019 · 50%",
  },
  {
    degree: "Secondary",
    institution: "Chhatenpali Gram Panchayat High School · BSE Odisha · 2017",
  },
];

const PROJECTS = [
  {
    id: "vida",
    title: "Vida AI — Portfolio Assistant",
    description:
      "An AI-powered portfolio assistant built with Spring Boot, MySQL and Gemini API, with visitor registration, contact requests and controlled private-access workflow.",
    tags: ["Java", "Spring Boot", "MySQL", "Gemini API"],
    visualType: "vida" as const,
    note: "The project link will be added shortly.",
  },
  {
    id: "fashion",
    title: "AI-powered Designer Fashion Platform",
    description:
      "A developing product-management and designer-fashion platform exploring product and order management, designer verification, demand insights and sales and profitability analytics.",
    tags: ["Spring Boot", "React", "MySQL", "Docker"],
    visualType: "fashion" as const,
    note: "The project link will be added shortly.",
  },
  {
    id: "security",
    title: "Automated Vulnerability Assessment Simulation",
    description:
      "A Java-based simulation of security checks covering password strength, firewall status, multi-factor authentication, software updates and antivirus status.",
    tags: ["Java", "Cybersecurity", "Simulation"],
    visualType: "security" as const,
    note: "The project link will be added shortly.",
  },
];

const CERTIFICATIONS = [
  { title: "Cyber Security Foundation", issuer: "Infosys Springboard" },
  { title: "SQL for Data Science", issuer: "Coursera" },
  { title: "Cloud Computing", issuer: "IBM · Coursera" },
  { title: "Microsoft Learn", issuer: "Learning badge" },
];

const CREATIVE = [
  {
    emoji: "🧩",
    title: "Jigsaw & Object Puzzles",
    description:
      "Putting scattered pieces together to complete a picture or object.",
  },
  {
    emoji: "✂️",
    title: "Paper Craft & Card Making",
    description: "Making handmade cards and paper creations.",
  },
  {
    emoji: "🏺",
    title: "Clay Modelling",
    description: "Shaping small objects and forms using clay.",
  },
  {
    emoji: "✏️",
    title: "Drawing & Sketching",
    description: "Drawing by observing references and everyday objects.",
  },
  {
    emoji: "👗",
    title: "Fashion & Outfit Ideas",
    description: "Imagining outfits and sketching dress design ideas.",
  },
  {
    emoji: "🎤",
    title: "Music & Performance",
    description: "Singing, dancing and acting.",
  },
];

export const PrivatePage: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const check = async () => {
      const id = localStorage.getItem("vidaVisitorId");
      if (!id) {
        appToast.info(
          "Access required",
          "Request access to view the full portfolio.",
        );
        navigate("/", { replace: true });
        return;
      }
      try {
        const res = await apiRequest<{ hasAccess?: boolean }>(
          `/api/access/verify/${encodeURIComponent(id)}`,
        );
        if (res.hasAccess !== true) {
          localStorage.removeItem("vidaVisitorId");
          appToast.warning(
            "Session expired",
            "Your portfolio access is no longer active.",
          );
          navigate("/", { replace: true });
          return;
        }
      } catch {
        appToast.error(
          "Verification failed",
          "Could not verify your access session.",
        );
        navigate("/", { replace: true });
        return;
      } finally {
        setLoading(false);
      }
    };
    check();
  }, [navigate]);

  const handleExit = () => {
    localStorage.removeItem("vidaVisitorId");
    appToast.info("Exited portfolio", "Visitor session cleared.");
    navigate("/", { replace: true });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (loading) return <FullScreenLoader message="Unlocking portfolio..." />;

  return (
    <div>
      <Navbar
        brand="Nibedita Mahanta"
        links={[
          { label: "About", href: "#privateAbout" },
          { label: "Skills", href: "#privateSkills" },
          { label: "Projects", href: "#privateProjects" },
          { label: "Contact", href: "#privateContact" },
        ]}
        actionLabel="Exit portfolio"
        onAction={handleExit}
      />
      <PrivateHero
        name="Nibedita Mahanta"
        subtitle="Thank you for taking the time to explore my work."
      />
      <AboutSection
        intro="I have a background in computer applications and an interest in software development, problem-solving and learning new technologies. I enjoy combining technical curiosity with creative thinking."
        approachTitle="My approach"
        approachText="I like understanding how things work, building practical projects and improving through hands-on learning."
      />
      <SkillsPlayground skills={SKILLS} />
      <EducationSection items={EDUCATION} />
      <ProjectsSection projects={PROJECTS} />
      <CertificationsSection items={CERTIFICATIONS} />
      <CreativeSection items={CREATIVE} />
      <ContactSection
        linkedinUrl="https://www.linkedin.com/in/nibedita-mahanta"
        githubUrl="https://github.com/Nibedita789"
      />
      <Footer />
    </div>
  );
};
