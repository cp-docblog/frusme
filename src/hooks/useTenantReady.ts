// src/hooks/useTenantReady.ts
import { useTenant } from '../contexts/TenantContext';

export const useTenantReady = () => {
  const { tenant, tenantLoading, tenantError } = useTenant();

  const isReady = !tenantLoading && !!tenant;
  const isError = !tenantLoading && !!tenantError;

  return {
    tenant,
    isReady,
    isLoading: tenantLoading,
    error: tenantError,
    isError,
  };
};
