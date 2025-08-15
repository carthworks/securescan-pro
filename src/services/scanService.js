import { supabase } from '../lib/supabase';

export const scanService = {
  // Target Websites
  getTargetWebsites: async () => {
    try {
      const { data, error } = await supabase?.from('target_websites')?.select('*')?.order('created_at', { ascending: false });
      
      if (error) throw error;
      return data || [];
    } catch (error) {
      throw error;
    }
  },

  createTargetWebsite: async (websiteData) => {
    try {
      const { data, error } = await supabase?.from('target_websites')?.insert([websiteData])?.select()?.single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      throw error;
    }
  },

  updateTargetWebsite: async (id, updates) => {
    try {
      const { data, error } = await supabase?.from('target_websites')?.update(updates)?.eq('id', id)?.select()?.single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      throw error;
    }
  },

  deleteTargetWebsite: async (id) => {
    try {
      const { error } = await supabase?.from('target_websites')?.delete()?.eq('id', id);
      
      if (error) throw error;
      return true;
    } catch (error) {
      throw error;
    }
  },

  // Vulnerability Scans
  getVulnerabilityScans: async () => {
    try {
      const { data, error } = await supabase?.from('vulnerability_scans')?.select(`
          *,
          target_websites (
            name,
            url
          )
        `)?.order('created_at', { ascending: false });
      
      if (error) throw error;
      return data || [];
    } catch (error) {
      throw error;
    }
  },

  getScanById: async (id) => {
    try {
      const { data, error } = await supabase?.from('vulnerability_scans')?.select(`
          *,
          target_websites (
            name,
            url
          )
        `)?.eq('id', id)?.single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      throw error;
    }
  },

  createVulnerabilityScan: async (scanData) => {
    try {
      const { data, error } = await supabase?.from('vulnerability_scans')?.insert([scanData])?.select()?.single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      throw error;
    }
  },

  updateScanStatus: async (id, status, updates = {}) => {
    try {
      const { data, error } = await supabase?.from('vulnerability_scans')?.update({ status, ...updates })?.eq('id', id)?.select()?.single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      throw error;
    }
  },

  // Vulnerabilities
  getVulnerabilitiesByScan: async (scanId) => {
    try {
      const { data, error } = await supabase?.from('vulnerabilities')?.select('*')?.eq('scan_id', scanId)?.order('severity', { ascending: false });
      
      if (error) throw error;
      return data || [];
    } catch (error) {
      throw error;
    }
  },

  createVulnerability: async (vulnerabilityData) => {
    try {
      const { data, error } = await supabase?.from('vulnerabilities')?.insert([vulnerabilityData])?.select()?.single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      throw error;
    }
  },

  updateVulnerability: async (id, updates) => {
    try {
      const { data, error } = await supabase?.from('vulnerabilities')?.update(updates)?.eq('id', id)?.select()?.single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      throw error;
    }
  },

  // Scan Configurations
  getScanConfigurations: async () => {
    try {
      const { data, error } = await supabase?.from('scan_configurations')?.select('*')?.order('is_default', { ascending: false })?.order('created_at', { ascending: false });
      
      if (error) throw error;
      return data || [];
    } catch (error) {
      throw error;
    }
  },

  createScanConfiguration: async (configData) => {
    try {
      const { data, error } = await supabase?.from('scan_configurations')?.insert([configData])?.select()?.single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      throw error;
    }
  },

  // Scan Reports
  getScanReports: async (scanId) => {
    try {
      const { data, error } = await supabase?.from('scan_reports')?.select('*')?.eq('scan_id', scanId)?.order('generated_at', { ascending: false });
      
      if (error) throw error;
      return data || [];
    } catch (error) {
      throw error;
    }
  },

  createScanReport: async (reportData) => {
    try {
      const { data, error } = await supabase?.from('scan_reports')?.insert([reportData])?.select()?.single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      throw error;
    }
  },

  // Dashboard Statistics
  getDashboardStats: async () => {
    try {
      const [scansResult, vulnerabilitiesResult, websitesResult] = await Promise.all([
        supabase?.from('vulnerability_scans')?.select('*'),
        supabase?.from('vulnerabilities')?.select('*'),
        supabase?.from('target_websites')?.select('*')
      ]);

      if (scansResult?.error) throw scansResult?.error;
      if (vulnerabilitiesResult?.error) throw vulnerabilitiesResult?.error;
      if (websitesResult?.error) throw websitesResult?.error;

      const scans = scansResult?.data || [];
      const vulnerabilities = vulnerabilitiesResult?.data || [];
      const websites = websitesResult?.data || [];

      // Calculate statistics
      const totalScans = scans?.length;
      const completedScans = scans?.filter(scan => scan?.status === 'completed')?.length;
      const runningScans = scans?.filter(scan => scan?.status === 'running')?.length;
      const totalVulnerabilities = vulnerabilities?.length;
      const highSeverityVulns = vulnerabilities?.filter(v => v?.severity === 'high' || v?.severity === 'critical')?.length;
      const totalWebsites = websites?.length;

      return {
        totalScans,
        completedScans,
        runningScans,
        totalVulnerabilities,
        highSeverityVulns,
        totalWebsites,
        scans: scans?.slice(0, 5), // Recent scans
        vulnerabilities: vulnerabilities?.slice(0, 10), // Recent vulnerabilities
      };
    } catch (error) {
      throw error;
    }
  },
};