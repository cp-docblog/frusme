import { useContent } from './useContent';
import { useTenant } from '../contexts/TenantContext';

export const useTenantContent = () => {
  const { tenant, loading: tenantLoading } = useTenant();
  const contentHook = useContent();

  // Get tenant-specific content with fallback
  const getTenantContent = (key: string, fallback: string = '') => {
    if (!tenant) return fallback;
    
    // Try to get tenant-specific content first
    const tenantKey = `${tenant.subdomain}_${key}`;
    const tenantContent = contentHook.getContent(tenantKey, '');
    
    if (tenantContent) return tenantContent;
    
    // Fall back to general content
    return contentHook.getContent(key, fallback);
  };

  // Get tenant-specific setting with fallback
  const getTenantSetting = (key: string, fallback: string = '') => {
    if (!tenant) return fallback;
    
    // Try to get tenant-specific setting first
    const tenantKey = `${tenant.subdomain}_${key}`;
    const tenantSetting = contentHook.getSetting(tenantKey, '');
    
    if (tenantSetting) return tenantSetting;
    
    // Fall back to general setting
    return contentHook.getSetting(key, fallback);
  };

  // Get tenant branding information
  const getTenantBranding = () => {
    if (!tenant) return null;
    
    return {
      name: tenant.name,
      logo: tenant.logo_url,
      primaryColor: tenant.primary_color,
      subdomain: tenant.subdomain
    };
  };

  // Check if content is tenant-specific
  const isTenantSpecific = (key: string) => {
    if (!tenant) return false;
    
    const tenantKey = `${tenant.subdomain}_${key}`;
    const tenantContent = contentHook.getContent(tenantKey, '');
    
    return !!tenantContent;
  };

  return {
    ...contentHook,
    tenant,
    tenantLoading,
    getTenantContent,
    getTenantSetting,
    getTenantBranding,
    isTenantSpecific
  };
};
