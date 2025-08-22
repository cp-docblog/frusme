import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { useTenant } from '../contexts/TenantContext';

export const useContent = () => {
  const { tenant, loading: tenantLoading, error: tenantError } = useTenant();
  const [content, setContent] = useState<Record<string, string>>({});
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAllData = useCallback(async () => {
    if (!tenant) return;
    
    try {
      setLoading(true);
      setError(null);
      
      const [contentResult, settingsResult] = await Promise.all([
        supabase
          .from('content_items')
          .select('*')
          .eq('is_published', true)
          .eq('tenant_id', tenant.id)
          .order('display_order', { ascending: true }),
        supabase
          .from('site_settings')
          .select('*')
          .eq('tenant_id', tenant.id)
          .order('key', { ascending: true })
      ]);

      if (contentResult.error) throw contentResult.error;
      if (settingsResult.error) throw settingsResult.error;

      const contentMap = (contentResult.data || []).reduce((acc, item) => {
        acc[item.key] = item.content;
        return acc;
      }, {} as Record<string, string>);

      const settingsMap = (settingsResult.data || []).reduce((acc, setting) => {
        acc[setting.key] = setting.value;
        return acc;
      }, {} as Record<string, string>);

      setContent(contentMap);
      setSettings(settingsMap);
    } catch (error) {
      console.error('Error fetching data:', error);
      setError('Failed to load content');
    } finally {
      setLoading(false);
    }
  }, [tenant]);

  useEffect(() => {
    if (!tenantLoading && tenant) {
      fetchAllData();
    } else if (!tenantLoading && tenantError) {
      setLoading(false);
      setError(tenantError);
    }
  }, [tenant, tenantLoading, tenantError, fetchAllData]);

  const getContent = (key: string, fallback: string = '') => {
    return content[key] || fallback;
  };

  const getSetting = (key: string, fallback: string = '') => {
    return settings[key] || fallback;
  };

  return {
    content,
    settings,
    loading,
    error,
    getContent,
    getSetting
  };
};
