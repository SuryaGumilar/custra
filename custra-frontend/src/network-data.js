const BASE_URL = "https://lead-scoring-portal-back-end-production.up.railway.app";

/**
 * Login
 * @param {Object} credentials - { username, password }
 * @returns {Promise<Object>}
 */
export async function login({ username, password }) {
  try {
    const response = await fetch(`${BASE_URL}/token`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ username, password })
    });

    const data = await response.json();
    if (!response.ok) return { error: true, data };

    if (data.access_token) {
      localStorage.setItem('access_token', data.access_token);
      localStorage.setItem('token_type', data.token_type);
    }

    return { error: false, data };
  } catch (err) {
    console.error("Login error:", err);
    return { error: true, data: null };
  }
}

/** Get token from localStorage */
export function getStoredToken() {
  return localStorage.getItem('access_token');
}

/** Remove token from localStorage */
export function removeStoredToken() {
  localStorage.removeItem('access_token');
  localStorage.removeItem('token_type');
}

/**
 * Get customer list with optional query params
 * @param {Object} params - { name, min_age, max_age, page, page_size }
 */
export async function getCustomers(params = {}) {
  try {
    const token = getStoredToken();
    if (!token) throw new Error("Token tidak ditemukan. Silakan login kembali.");

    const query = new URLSearchParams(params).toString();
    const url = query ? `${BASE_URL}/?${query}` : `${BASE_URL}/`;

    const response = await fetch(url, {
      method: "GET",
      headers: { "Authorization": `Bearer ${token}`, "Content-Type": "application/json" }
    });

    if (response.status === 401) {
      removeStoredToken();
      throw new Error("Sesi Anda telah berakhir. Silakan login kembali.");
    }

    if (!response.ok) {
      const message = await response.text();
      throw new Error(`Gagal mengambil daftar customer: ${message}`);
    }

    return response.json();
  } catch (error) {
    console.error("Get Customers Error:", error);
    throw error;
  }
}

/**
 * Get customer detail by ID
 * @param {number} id
 */
export async function getCustomerById(id) {
  try {
    const token = getStoredToken();
    if (!token) throw new Error("Token tidak ditemukan. Silakan login kembali.");

    const response = await fetch(`${BASE_URL}/customers/${id}`, {
      method: "GET",
      headers: { "Authorization": `Bearer ${token}`, "Content-Type": "application/json" }
    });

    if (response.status === 401) {
      removeStoredToken();
      throw new Error("Sesi Anda telah berakhir. Silakan login kembali.");
    }

    if (!response.ok) {
      const message = await response.text();
      throw new Error(`Gagal mengambil detail customer: ${message}`);
    }

    return response.json();
  } catch (error) {
    console.error("Get Customer Detail Error:", error);
    throw error;
  }
}

/** =================== FUNGSI TAMBAHAN =================== */

/**
 * Ambil semua halaman customers sekaligus
 * @param {Object} filters - Filter parameters
 * @param {Function} onProgress - Callback (currentPage, totalPages, itemCount, total)
 */
export async function getAllCustomers(filters = {}, onProgress = null) {
  try {
    const allItems = [];
    let currentPage = 1;

    const firstPage = await getCustomers({ ...filters, page: 1, page_size: 100 });
    const totalPages = firstPage.total_pages;
    const totalCount = firstPage.total;
    const charts = firstPage.charts;

    allItems.push(...firstPage.items);
    if (onProgress) onProgress(currentPage, totalPages, allItems.length, totalCount);

    for (let page = 2; page <= totalPages; page++) {
      const pageData = await getCustomers({ ...filters, page, page_size: 100 });
      allItems.push(...pageData.items);
      if (onProgress) onProgress(page, totalPages, allItems.length, totalCount);
      await new Promise(resolve => setTimeout(resolve, 100));
    }

    return { total: firstPage.total, total_pages: firstPage.total_pages, items: allItems, charts };
  } catch (error) {
    console.error("Get All Customers Error:", error);
    throw error;
  }
}

/**
 * Ambil detail multiple customers sekaligus
 * @param {number[]} customerIds
 * @param {Function} onProgress - Callback (current, total)
 */
export async function getMultipleCustomerDetails(customerIds, onProgress = null) {
  try {
    const details = [];
    const total = customerIds.length;

    for (let i = 0; i < total; i++) {
      try {
        const detail = await getCustomerById(customerIds[i]);
        details.push(detail);
        if (onProgress) onProgress(i + 1, total);
        await new Promise(resolve => setTimeout(resolve, 50));
      } catch (error) {
        console.error(`Failed to fetch customer ${customerIds[i]}:`, error);
      }
    }

    return details;
  } catch (error) {
    console.error("Get Multiple Customer Details Error:", error);
    throw error;
  }
}

/**
 * Ambil semua customers beserta detail lengkap
 * WARNING: melakukan banyak request
 */
export async function getAllCustomersWithDetails(filters = {}, onProgress = null) {
  try {
    const allCustomers = await getAllCustomers(filters, (page, totalPages, itemCount, total) => {
      if (onProgress) onProgress({ stage: 'fetching_list', page, totalPages, itemCount, total });
    });

    const customerIds = allCustomers.items.map(c => c.customer_id);
    const details = await getMultipleCustomerDetails(customerIds, (current, total) => {
      if (onProgress) onProgress({ stage: 'fetching_details', current, total });
    });

    return { total: allCustomers.total, charts: allCustomers.charts, items: details };
  } catch (error) {
    console.error("Get All Customers With Details Error:", error);
    throw error;
  }
}
