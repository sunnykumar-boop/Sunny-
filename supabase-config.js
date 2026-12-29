/* ==========================================================================
   Supabase Client Configuration (Public Publishable Key ONLY)
   NEVER put a service_role / secret key in frontend JavaScript.
   Admin authentication uses Supabase Auth JWT + strict RLS (app_metadata.role = 'admin').
   ========================================================================== */

const SUPABASE_CONFIG = {
  url: "https://bykdhvzgytofccylxbuv.supabase.co",
  publishableKey: "sb_publishable_W-62LrVtF-bBXEZ8nhzP5g_of68l1Ty"
};

const SESSION_KEY = "sk_portfolio_admin_session";

window.PortfolioSupabase = {
  enabled: Boolean(SUPABASE_CONFIG.url && SUPABASE_CONFIG.publishableKey),

  headers(extra = {}, token = null) {
    const h = {
      apikey: SUPABASE_CONFIG.publishableKey,
      Accept: "application/json",
      ...extra
    };
    if (token) h.Authorization = `Bearer ${token}`;
    return h;
  },

  /* ---------- Session (sessionStorage only) ---------- */
  getSession() {
    try {
      const raw = sessionStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed?.access_token) return null;
      if (parsed.expires_at && Date.now() >= parsed.expires_at * 1000) {
        sessionStorage.removeItem(SESSION_KEY);
        return null;
      }
      return parsed;
    } catch {
      return null;
    }
  },

  setSession(data) {
    const session = {
      access_token: data.access_token,
      expires_at: data.expires_at || Math.floor(Date.now() / 1000) + (data.expires_in || 3600),
      user: data.user || null
    };
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
    return session;
  },

  clearSession() {
    sessionStorage.removeItem(SESSION_KEY);
  },

  /* ---------- Auth ---------- */
  async signIn(email, password) {
    const res = await fetch(`${SUPABASE_CONFIG.url}/auth/v1/token?grant_type=password`, {
      method: "POST",
      headers: this.headers({ "Content-Type": "application/json" }),
      body: JSON.stringify({ email, password })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error_description || data.msg || data.message || "Invalid login credentials");
    }
    if (data.user?.app_metadata?.role !== "admin") {
      throw new Error("This account does not have admin access.");
    }
    return this.setSession(data);
  },

  async signOut() {
    const session = this.getSession();
    if (session?.access_token) {
      await fetch(`${SUPABASE_CONFIG.url}/auth/v1/logout`, {
        method: "POST",
        headers: this.headers({}, session.access_token)
      }).catch(() => {});
    }
    this.clearSession();
  },

  /* ---------- Public Data API ---------- */
  async select(table, query = "", token = null) {
    if (!this.enabled) return null;
    const qs = query ? `?${query}` : "";
    const res = await fetch(`${SUPABASE_CONFIG.url}/rest/v1/${table}${qs}`, {
      method: "GET",
      headers: this.headers({}, token)
    });
    if (!res.ok) {
      throw new Error(`Supabase SELECT ${table} failed (${res.status})`);
    }
    return res.json();
  },

  async insert(table, payload, token = null) {
    if (!this.enabled) throw new Error("Supabase not configured");
    const res = await fetch(`${SUPABASE_CONFIG.url}/rest/v1/${table}`, {
      method: "POST",
      headers: this.headers(
        {
          "Content-Type": "application/json",
          Prefer: token ? "return=representation" : "return=minimal"
        },
        token
      ),
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      throw new Error(`Supabase INSERT ${table} failed (${res.status}): ${errText}`);
    }
    return token ? res.json().catch(() => true) : true;
  },

  async update(table, query, payload, token) {
    if (!token) throw new Error("Admin authentication required");
    const res = await fetch(`${SUPABASE_CONFIG.url}/rest/v1/${table}?${query}`, {
      method: "PATCH",
      headers: this.headers(
        {
          "Content-Type": "application/json",
          Prefer: "return=representation"
        },
        token
      ),
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      throw new Error(`Supabase UPDATE ${table} failed (${res.status}): ${errText}`);
    }
    return res.json().catch(() => true);
  },

  async remove(table, query, token) {
    if (!token) throw new Error("Admin authentication required");
    const res = await fetch(`${SUPABASE_CONFIG.url}/rest/v1/${table}?${query}`, {
      method: "DELETE",
      headers: this.headers({}, token)
    });
    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      throw new Error(`Supabase DELETE ${table} failed (${res.status}): ${errText}`);
    }
    return true;
  }
};
