import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { AuthService } from '../service/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const auth=inject (AuthService)
  const islogin= auth.isLogin.getValue()
  return islogin;
};
