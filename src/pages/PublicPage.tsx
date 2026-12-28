// src/pages/PublicPage.tsx
import React, { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../api/apiClient";
import { appToast } from "../components/common/AppToaster";
import { FullScreenLoader } from "../components/common/FullScreenLoader";
import { Navbar } from "../components/common/Navbar";
import { Footer } from "../components/common/Footer";
import { HeroSection } from "../components/public/HeroSection";
import { WelcomeSection } from "../components/public/WelcomeSection";
import { VidaChatSection } from "../components/public/VidaChatSection";
import { AccessRequestSection } from "../components/public/AccessRequestSection";
import { AccessStatusFab } from "../components/public/AccessStatusFab";

export const PublicPage: React.FC = () => {
  const navigate = useNavigate();
  const [booting, setBooting] = useState(true);
  const [checking, setChecking] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [visitorId, setVisitorId] = useState<string | null>(
    localStorage.getItem("vidaVisitorId"),
  );

  const verifyAccess = useCallback(
    async (id: string, isInitial = false) => {
      if (!isInitial) {
        setChecking(true);
        setStatusMessage(null);
      }
      try {
        const res = await apiRequest<{
          hasAccess?: boolean;
          revoked?: boolean;
          expired?: boolean;
        }>(`/api/access/verify/${encodeURIComponent(id)}`);

        if (res.hasAccess === true) {
          appToast.success(
            "Access granted",
            "Redirecting to full portfolio...",
          );
          navigate("/portfolio", { replace: true });
          return;
        }
        if (res.revoked === true || res.expired === true) {
          localStorage.removeItem("vidaVisitorId");
          setVisitorId(null);
          const msg = "Your previous access expired or was revoked.";
          setStatusMessage(msg);
          appToast.warning("Access expired", msg);
          return;
        }
        if (!isInitial) {
          const msg = "Still pending approval. Try again in a bit.";
          setStatusMessage(msg);
          appToast.info("Still pending", msg);
        }
      } catch (err: any) {
        if (/\b404\b/.test(String(err?.message || ""))) {
          localStorage.removeItem("vidaVisitorId");
          setVisitorId(null);
          appToast.warning(
            "Visitor not found",
            "Saved visitor ID was cleared.",
          );
        } else if (!isInitial) {
          const msg = err?.message || "Could not verify access right now.";
          setStatusMessage(msg);
          appToast.error("Check failed", msg);
        }
      } finally {
        if (isInitial) setBooting(false);
        setChecking(false);
      }
    },
    [navigate],
  );

  useEffect(() => {
    const saved = localStorage.getItem("vidaVisitorId");
    if (!saved) {
      setBooting(false);
      return;
    }
    verifyAccess(saved, true);
  }, [verifyAccess]);

  const handleClearVisitor = () => {
    localStorage.removeItem("vidaVisitorId");
    setVisitorId(null);
    setStatusMessage(null);
    appToast.info("Cleared", "Saved visitor ID removed.");
  };

  if (booting)
    return <FullScreenLoader message="Verifying access session..." />;

  return (
    <div>
      <Navbar
        brand="Nibedita Mahanta"
        links={[
          { label: "Welcome", href: "#welcome" },
          { label: "Vida AI", href: "#vida" },
          { label: "Access", href: "#visitor" },
        ]}
      />
      <HeroSection
        eyebrow="MCA · Software & AI Portfolio"
        firstName="Nibedita"
        lastName="Mahanta"
        description="Welcome to my portfolio space. Chat with Vida AI or request access to unlock the full project archive."
        note="Crafted with curiosity, systems thinking & design"
      />
      <WelcomeSection
        title="Private by design."
        description="I'm Nibedita. The complete professional portfolio—including interactive skill cards, engineering projects, and direct contact—unlocks after access approval."
      />
      <VidaChatSection visitorId={visitorId} />
      <AccessRequestSection
        onVisitorCreated={(id) => {
          setVisitorId(id);
          setStatusMessage(
            "Request submitted. Click Check Access after approval.",
          );
        }}
      />
      <AccessStatusFab
        visitorId={visitorId}
        checking={checking}
        message={statusMessage}
        onCheckAccess={() => visitorId && verifyAccess(visitorId, false)}
        onClearVisitor={handleClearVisitor}
      />
      <Footer showAdminLink />
    </div>
  );
};
