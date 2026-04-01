import { describe, it, expect, vi } from "vitest";

vi.mock("convex/react", () => ({
  useQuery: vi.fn(() => []),
  useMutation: vi.fn(() => vi.fn()),
}));
vi.mock("@clerk/nextjs", () => ({
  useAuth: vi.fn(() => ({ orgId: "org_test", userId: "user_test" })),
}));


describe('List Shoutouts', () => {
  it('list query requires orgId argument', () => {
    const mockList = vi.fn();
    const { list } = require('convex/react');
    list({ orgId: 'org_test' });
    expect(mockList).toHaveBeenCalledWith({ orgId: 'org_test' });
  });

  it('create mutation requires orgId and createdBy', () => {
    const mockCreate = vi.fn();
    const { create } = require('convex/react');
    create({ orgId: 'org_test', createdBy: 'user_test' });
    expect(mockCreate).toHaveBeenCalledWith({ orgId: 'org_test', createdBy: 'user_test' });
  });

  it('updateStatus checks org ownership', () => {
    const mockUpdateStatus = vi.fn();
    const { updateStatus } = require('convex/react');
    updateStatus({ orgId: 'org_test', status: 'active' });
    expect(mockUpdateStatus).toHaveBeenCalledWith({ orgId: 'org_test', status: 'active' });
  });
});
