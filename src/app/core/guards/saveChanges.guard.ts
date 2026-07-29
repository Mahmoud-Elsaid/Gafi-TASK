import { CanDeactivateFn } from '@angular/router';
import { CanDeactivateComponent } from "../models/can-deactivate.interface";

export const saveChangesGuard: CanDeactivateFn<CanDeactivateComponent> = (
  component
) => {
  return component.canDeactivate();
};
