import { AuthProvider } from "./AuthContext";
import { ThemeProvider } from "./ThemeContext";
import { SidebarProvider } from "./SidebarContext";
import { PortfolioProvider } from "./PortfolioContext";
import { CodingProvider } from "./CodingContext";
import { GitHubProvider } from "./GitHubContext";
import { NotificationProvider } from "./NotificationContext";
export default function AppProviders({ children }) {
  return (
    <AuthProvider>
      <ThemeProvider>
        <SidebarProvider>
          <PortfolioProvider>
            <CodingProvider>
              <GitHubProvider>
                <NotificationProvider>{children}</NotificationProvider>
              </GitHubProvider>
            </CodingProvider>
          </PortfolioProvider>
        </SidebarProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}
