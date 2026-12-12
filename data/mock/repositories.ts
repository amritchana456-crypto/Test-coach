import type {
  ClientDashboardData,
  ClientSummary,
  CoachProfile,
  CoachingRepository,
} from "../types";
import { MOCK_CLIENTS, MOCK_CLIENT_DASHBOARD, MOCK_COACH } from "./seed";

class MockCoachingRepository implements CoachingRepository {
  async getClientDashboard(clientId?: string): Promise<ClientDashboardData> {
    const matched = clientId
      ? MOCK_CLIENTS.find((c) => c.id === clientId)
      : undefined;
    return {
      ...MOCK_CLIENT_DASHBOARD,
      client: matched ?? MOCK_CLIENT_DASHBOARD.client,
    };
  }

  async getCoachProfile(): Promise<CoachProfile> {
    return MOCK_COACH;
  }

  async getClients(): Promise<ClientSummary[]> {
    return MOCK_CLIENTS;
  }
}

export const mockRepository: CoachingRepository = new MockCoachingRepository();
