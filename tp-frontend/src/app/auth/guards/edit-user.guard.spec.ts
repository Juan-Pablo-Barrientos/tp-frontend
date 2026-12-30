import { EditUserGuard } from './edit-user.guard';

describe('EditUserGuard', () => {
  const route: any = { paramMap: { get: () => '7' } };
  const router: any = { parseUrl: () => '/' };
  const toastr: any = { error: () => undefined };

  const guardFor = (loggedIn: boolean, role: string | null, id: number | null) =>
    new EditUserGuard(
      { isLoggedIn: () => loggedIn, getUserRole: () => role, getUserId: () => id } as any,
      router,
      toastr,
    );

  it('deniega al anonimo', () => {
    expect(guardFor(false, null, null).canActivate(route)).not.toBe(true);
  });

  it('deniega a un Client que no es el dueño', () => {
    expect(guardFor(true, 'Client', 3).canActivate(route)).not.toBe(true);
  });

  it('deniega a un Author que no es el dueño', () => {
    expect(guardFor(true, 'Author', 3).canActivate(route)).not.toBe(true);
  });

  it('deja pasar al dueño y al Admin', () => {
    expect(guardFor(true, 'Client', 7).canActivate(route)).toBe(true);
    expect(guardFor(true, 'Admin', 3).canActivate(route)).toBe(true);
  });
});
