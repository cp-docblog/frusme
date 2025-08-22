import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { supabase } from '../lib/supabase';
import LoadingSpinner from '../components/LoadingSpinner'; // Assuming you have this component

// Define the structure of a Tenant from your database
interface Tenant {
  id: string;
  name: string;
  subdomain: string;
  logo_url: string | null;
  primary_color: string | null;
  created_at: string;
  updated_at: string;
}

// Define the shape of the context value
interface TenantContextType {
  tenant: Tenant | null;
  loading: boolean;
  error: string | null;
  subdomain: string | null;
}

// Create the context with a default undefined value
const TenantContext = createContext<TenantContextType | undefined>(undefined);

// Custom hook to use the TenantContext
export const useTenant = () => {
  const context = useContext(TenantContext);
  if (context === undefined) {
    throw new Error('useTenant must be used within a TenantProvider');
  }
  return context;
};

// TenantProvider component
export const TenantProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [tenant, setTenant] = useState<Tenant | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [subdomain, setSubdomain] = useState<string | null>(null);

  useEffect(() => {
    const fetchTenant = async () => {
      setLoading(true);
      setError(null);

      let currentSubdomain: string | null = null;

      // Determine subdomain from hostname
      const hostname = window.location.hostname;
      const parts = hostname.split('.');

      if (hostname === 'localhost' || hostname === '127.0.0.1') {
        // For local development, use an environment variable
        currentSubdomain = import.meta.env.VITE_DEV_TENANT_SUBDOMAIN;
        if (!currentSubdomain) {
          setError('VITE_DEV_TENANT_SUBDOMAIN is not set in .env for local development.');
          setLoading(false);
          return;
        }
      } else if (parts.length > 2) {
        // Assuming format: subdomain.domain.com
        currentSubdomain = parts[0];
      } else {
        // If no subdomain (e.g., domain.com), assume a 'default' or 'main' tenant
        // You might want to adjust this logic based on your specific domain setup
        currentSubdomain = 'dsk4u'; // Or whatever your main tenant's subdomain is
      }

      setSubdomain(currentSubdomain);

      if (!currentSubdomain) {
        setError('Could not determine tenant subdomain.');
        setLoading(false);
        return;
      }

      try {
        const { data, error: dbError } = await supabase
          .from('tenants')
          .select('*')
          .eq('subdomain', currentSubdomain)
          .single();

        if (dbError) {
          if (dbError.code === 'PGRST116') { // No rows found
            setError(`Tenant with subdomain '${currentSubdomain}' not found.`);
          } else {
            setError(`Failed to fetch tenant data: ${dbError.message}`);
          }
          setTenant(null);
        } else if (data) {
          setTenant(data);
        } else {
          setError(`Tenant with subdomain '${currentSubdomain}' not found.`);
          setTenant(null);
        }
      } catch (err: unknown) {
        const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred';
        setError(`An unexpected error occurred: ${errorMessage}`);
        setTenant(null);
      } finally {
        setLoading(false);
      }
    };

    fetchTenant();
  }, []); // Empty dependency array means this runs once on mount

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" text="Loading your workspace..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-red-50">
        <div className="text-center p-8 rounded-lg shadow-md bg-white">
          <h2 className="text-2xl font-bold text-red-700 mb-4">Error Loading Workspace</h2>
          <p className="text-gray-700 mb-4">{error}</p>
          <p className="text-sm text-gray-500">Please ensure the subdomain is correct or contact support.</p>
        </div>
      </div>
    );
  }

  if (!tenant) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center p-8 rounded-lg shadow-md bg-white">
          <h2 className="text-2xl font-bold text-gray-700 mb-4">Workspace Not Found</h2>
          <p className="text-gray-700 mb-4">The requested workspace could not be loaded. Please check the URL.</p>
          <p className="text-sm text-gray-500">If you believe this is an error, please contact support.</p>
        </div>
      </div>
    );
  }

  return (
    <TenantContext.Provider value={{ tenant, loading, error, subdomain }}>
      {children}
    </TenantContext.Provider>
  );
};
