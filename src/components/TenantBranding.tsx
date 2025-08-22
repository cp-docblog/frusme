import React from 'react';
import { useTenant } from '../contexts/TenantContext';

interface TenantBrandingProps {
  children: React.ReactNode;
  className?: string;
}

const TenantBranding: React.FC<TenantBrandingProps> = ({ children, className = '' }) => {
  const { tenant } = useTenant();

  if (!tenant) {
    return <>{children}</>;
  }

  // Create CSS variables for tenant-specific colors
  const tenantStyles = {
    '--tenant-primary-color': tenant.primary_color || '#EAB308',
    '--tenant-secondary-color': tenant.primary_color ? adjustBrightness(tenant.primary_color, -20) : '#000000',
    '--tenant-accent-color': tenant.primary_color ? adjustBrightness(tenant.primary_color, 20) : '#FFFFFF',
  } as React.CSSProperties;

  return (
    <div 
      className={`tenant-branding ${className}`}
      style={tenantStyles}
    >
      {children}
    </div>
  );
};

// Helper function to adjust color brightness
function adjustBrightness(hex: string, percent: number): string {
  const num = parseInt(hex.replace('#', ''), 16);
  const amt = Math.round(2.55 * percent);
  const R = (num >> 16) + amt;
  const G = (num >> 8 & 0x00FF) + amt;
  const B = (num & 0x0000FF) + amt;
  
  return '#' + (
    0x1000000 +
    (R < 255 ? (R < 1 ? 0 : R) : 255) * 0x10000 +
    (G < 255 ? (G < 1 ? 0 : G) : 255) * 0x100 +
    (B < 255 ? (B < 1 ? 0 : B) : 255)
  ).toString(16).slice(1);
}

export default TenantBranding;
