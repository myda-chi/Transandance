import { Routes, Route} from "react-router-dom";

import ParentLayout from "./layouts/ParentLayout";
import ChildLayout from "./layouts/ChildLayout";
import PublicLayout from "./layouts/PublicLayout";

import ChallengePage from "../pages/child/ChallengePage";
import FriendsPage from "../pages/child/FriendsPage";
import IslandMapPage from "../pages/child/IslandMapPage";
import LevelCompleltePage from "../pages/child/LevelCompletePage";
import LevelPage from "../pages/child/LevelPage";
import ChildMatchHistoryPage from "../pages/child/MatchHistoryPage";

import PrivacyPolicyPage from "../pages/legal/PrivacyPolicyPage";
import TermsPage from "../pages/legal/TermsPage";
import NotFoundPage from "../pages/NotFoundPage";

import ChildSettingsPage from "../pages/parent/ChildSettingsPage";
import ParentDashboardPage from "../pages/parent/ParentDashboardPage";
import ParentMatchHistoryPage from "../pages/parent/MatchHistoryPage";


import ParentLoginPage from "../pages/public/ParentLoginPage";
import ParentRegisterPage from "../pages/public/ParentRegisterPage";
import LandingPage from "../pages/public/LandingPage";

function AppRoutes() {
    return (
        <Routes>
            <Route element={<PublicLayout />}>
                <Route path="/" element={<LandingPage />} />
                <Route path="/parent/login" element={<ParentLoginPage />} />
                <Route path="/parent/register" element={<ParentRegisterPage />} />
                <Route path="/privacy" element={<PrivacyPolicyPage />} />
                <Route path="/terms" element={<TermsPage />} />
            </Route>

            <Route path="/parent" element={<ParentLayout />}>
                <Route path="dashboard" element={<ParentDashboardPage />} />
                <Route path="matches" element={<ParentMatchHistoryPage />} />
                <Route path="children/:childId/settings" element={<ChildSettingsPage />} />
            </Route>

            <Route path="/child" element={<ChildLayout />}>
                <Route path="islands" element={<IslandMapPage />} />
                <Route path="level/:levelId" element={<LevelPage />} />
                <Route path="level/:levelId/complete" element={<LevelCompleltePage />} />
                <Route path="friends" element={<FriendsPage />} />
                <Route path="matches" element={<ChildMatchHistoryPage />} />
                <Route path="challenge" element={<ChallengePage />} />
            </Route>
            <Route path="*" element={<NotFoundPage />} />
        </Routes>
    );
}

export default AppRoutes;