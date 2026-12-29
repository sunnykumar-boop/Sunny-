/* ==========================================================================
   Supabase Client Configuration (Public Publishable Key ONLY)
   NEVER put a service_role / secret key in frontend JavaScript.
   ========================================================================== */

const SUPABASE_CONFIG = {
  url: "https://bykdhvzgytofccylxbuv.supabase.co",
  publishableKey: "sb_publishable_W-62LrVtF-bBXEZ8nhzP5g_of68l1Ty"
};

window.PortfolioSupabase = {
  enabled: Boolean(SUPABASE_CONFIG.url && SUPABASE_CONFIG.publishableKey),

  headers(extra = {}) {
    return {
      apikey: SUPABASE_CONFIG.publishableKey,
      Accept: "application/json",
      ...extra
    };
  },

  async select(table, query = "") {
    if (!this.enabled) return null;
    const qs = query ? `?${query}` : "";
    const res = await fetch(`${SUPABASE_CONFIG.url}/rest/v1/${table}${qs}`, {
      method: "GET",
      headers: this.headers()
    });
    if (!res.ok) {
      throw new Error(`Supabase SELECT ${table} failed (${res.status})`);
    }
    return res.json();
  },

  async insert(table, payload) {
    if (!this.enabled) throw new Error("Supabase not configured");
    const res = await fetch(`${SUPABASE_CONFIG.url}/rest/v1/${table}`, {
      method: "POST",
      headers: this.headers({
        "Content-Type": "application/json",
        Prefer: "return=minimal"
      }),
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      throw new Error(`Supabase INSERT ${table} failed (${res.status}): ${errText}`);
    }
    return true;
  }
};
