import { useNavigate } from "react-router";
import { useUser } from "@clerk/clerk-react";
import { useState } from "react";
import { useActiveSessions, useCreateSession, useMyRecentSessions } from "../hooks/useSessions";

import Navbar from "../components/Navbar";
import WelcomeSection from "../components/WelcomeSection";
import StatsCards from "../components/StatsCards";
import ActiveSessions from "../components/ActiveSessions";
import RecentSessions from "../components/RecentSessions";
import CreateSessionModal from "../components/CreateSessionModal";
import Footer from "../components/Footer";

function DashboardPage() {
  const navigate = useNavigate();
  const { user } = useUser();
  const [showCreateModal, setShowCreateModal] = useState(false);

  const createSessionMutation = useCreateSession();
  const { data: activeSessionsData, isLoading: loadingActiveSessions } = useActiveSessions();
  const { data: recentSessionsData, isLoading: loadingRecentSessions } = useMyRecentSessions();

  const handleCreateRoom = (data) => {
    if (!data.language) return;

    createSessionMutation.mutate(
      {
        name: data.name,
        language: data.language,
        sessionType: data.sessionType,
        maxParticipants: data.maxParticipants,
      },
      {
        onSuccess: (response) => {
          setShowCreateModal(false);
          navigate(`/session/${response.session._id}`);
        },
      }
    );
  };

  const activeSessions = activeSessionsData?.sessions || [];
  const recentSessions = recentSessionsData?.sessions || [];

  const isUserInSession = (session) => {
    if (!user?.id) return false;
    return (
      session.host?.clerkId === user.id ||
      session.participants?.some((p) => p.clerkId === user.id)
    );
  };

  return (
    <>
      <div className="min-h-screen flex flex-col bg-base-100">
        <Navbar />
        <WelcomeSection onCreateSession={() => setShowCreateModal(true)} />

        <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-8 space-y-8">
          <StatsCards
            activeSessionsCount={activeSessions.length}
            recentSessionsCount={recentSessions.length}
          />

          <ActiveSessions
            sessions={activeSessions}
            isLoading={loadingActiveSessions}
            isUserInSession={isUserInSession}
            onCreateSession={() => setShowCreateModal(true)}
          />

          <RecentSessions sessions={recentSessions} isLoading={loadingRecentSessions} />
        </main>

        <Footer />
      </div>

      <CreateSessionModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onCreateRoom={handleCreateRoom}
        isCreating={createSessionMutation.isPending}
      />
    </>
  );
}

export default DashboardPage;
