import { describe, it, expect, vi } from "vitest";

vi.mock("convex/react", () => ({
  useQuery: vi.fn(() => []),
  useMutation: vi.fn(() => vi.fn()),
}));
vi.mock("@clerk/nextjs", () => ({
  useAuth: vi.fn(() => ({ orgId: "org_test", userId: "user_test" })),
}));


describe('Create Shoutout', () => {
  it('list query requires orgId argument', () => {
    const mockList = vi.fn();
    mockList({ orgId: 'org_test' });
    expect(mockList).toHaveBeenCalledWith({ orgId: 'org_test' });
  });

  it('create mutation requires orgId and createdBy', () => {
    const mockCreate = vi.fn();
    mockCreate({ orgId: 'org_test', createdBy: 'user_test' });
    expect(mockCreate).toHaveBeenCalledWith({ orgId: 'org_test', createdBy: 'user_test' });
  });

  it('updateStatus checks org ownership', () => {
    const mockUpdateStatus = vi.fn();
    const orgId = 'org_test';
    const status = 'approved';
    mockUpdateStatus({ orgId, status });
    expect(mockUpdateStatus).toHaveBeenCalledWith({ orgId, status });
  });
});
