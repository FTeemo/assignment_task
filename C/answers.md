# C. Xero API Questions — Answers

---

## C1. How would you prove that our Xero API connection is working before checking invoices?

The most reliable way to verify the Xero API connection is to call the **Connections endpoint**:

```
GET https://api.xero.com/connections
Authorization: Bearer {access_token}
```

**What this proves:**
- The OAuth 2.0 access token is valid and not expired.
- The authenticated user has at least one authorised Xero tenant (organisation).
- The network connectivity and TLS handshake to `api.xero.com` are working.

**Expected response:** A JSON array of tenant objects, each containing `id`, `tenantId`, `tenantType` (e.g. `"ORGANISATION"`), and `tenantName`.

**Fallback / additional check:** If `/connections` succeeds but you want extra confidence specifically for the Accounting API, you could also call a lightweight Accounting API endpoint with `summaryOnly=true`, such as:

```
GET https://api.xero.com/api.xro/2.0/Invoices?summaryOnly=true&page=1
```

This confirms the tenant ID is valid for the Accounting API scope and that the tenant has granted the `accounting.transactions` (or equivalent) scope.

---

## C2. If `/connections` works but `GET /Invoices` fails, what would you check?

I would systematically check the following, in order of likelihood:

1. **Tenant ID**: `/connections` returns a list of tenants. `GET /Invoices` requires the correct `xero-tenant-id` header. Verify you are sending the correct tenant ID from the connections response — not a different tenant, and not omitting the header entirely.

2. **OAuth scopes**: The access token may have been obtained with insufficient scopes (e.g. `offline_access` only, lacking `accounting.transactions`). Verify the token's scopes cover the Accounting API's Invoices endpoint. The required scope is typically `accounting.transactions` or `accounting.transactions.read`.

3. **HTTP status code from the failed response**:
   - **401 Unauthorized**: Token expired or invalid. Refresh the access token using the refresh token.
   - **403 Forbidden**: The tenant/user does not have permission to read invoices (insufficient user role or scopes).
   - **404 Not Found**: The tenant ID is valid but the organisation may not have the Accounting API enabled, or the URL is malformed.
   - **429 Too Many Requests**: Rate limited (see C5).
   - **500/503**: Xero-side server issue — implement retry with exponential backoff.

4. **URL correctness**: Confirm the endpoint URL is exactly `https://api.xero.com/api.xro/2.0/Invoices` (note: `api.xro/2.0` path, not a typo).

5. **Required headers**: Ensure `Accept: application/json` is set if expecting JSON responses. Xero defaults to XML without this header.

6. **Query parameters**: If using filters like `where`, `ContactID`, or date parameters, verify their format. An invalid filter can cause a 400 Bad Request.

---

## C3. What endpoint would you call to check invoices?

To retrieve a list of invoices:

```
GET https://api.xero.com/api.xro/2.0/Invoices
```

**Required headers:**
- `Authorization: Bearer {access_token}`
- `Xero-tenant-id: {tenant_id}`
- `Accept: application/json` (recommended for JSON response)

**Optional query parameters:**
- `summaryOnly=true` — returns only lightweight fields (InvoiceID, Contact, Date, Total, etc.), useful for listing/dashboard views.
- `page=N` — pagination (100 invoices per page by default).
- `where=...` — filter expressions (e.g. `where=Type=="ACCREC"` for sales invoices).
- `IDs=...` — comma-separated list of Invoice IDs.
- `ContactID=...` — filter by contact.
- `DateFrom=...&DateTo=...` — date range.
- `Status=...` — filter by status (DRAFT, SUBMITTED, AUTHORISED, PAID, VOIDED, DELETED).

**Example:**
```
GET https://api.xero.com/api.xro/2.0/Invoices?summaryOnly=true&Status=AUTHORISED
Authorization: Bearer eyJ...
Xero-tenant-id: abc123-def456...
Accept: application/json
```

---

## C4. How would you check one specific invoice?

Call the Invoices endpoint with the invoice's GUID (UUID):

```
GET https://api.xero.com/api.xro/2.0/Invoices/{InvoiceID}
```

**Required headers:**
- `Authorization: Bearer {access_token}`
- `Xero-tenant-id: {tenant_id}`
- `Accept: application/json`

**Example:**
```
GET https://api.xero.com/api.xro/2.0/Invoices/3fa85f64-5717-4562-b3fc-2c963f66afa6
Authorization: Bearer eyJ...
Xero-tenant-id: abc123-def456...
Accept: application/json
```

This returns the full invoice object including line items, payments, credit notes, prepayments, overpayments, and history.

**Alternative approach** — use the `IDs` query parameter on the list endpoint for batch retrieval:
```
GET https://api.xero.com/api.xro/2.0/Invoices?IDs=guid1,guid2
```

---

## C5. If the invoice API returns 429, how should the backend handle it?

A **429 Too Many Requests** response means the Xero API rate limit has been exceeded. The backend should implement a **robust retry strategy with exponential backoff**.

### Immediate handling

1. **Read the `Retry-After` header** from the 429 response. Xero includes this header to indicate how many seconds to wait before retrying.
2. **If `Retry-After` is present**, wait exactly that duration before retrying.
3. **If `Retry-After` is absent**, default to an exponential backoff starting at 1 second.

### Recommended implementation pattern

```
Pseudo-code:

MAX_RETRIES = 5
BASE_DELAY_MS = 1000  # 1 second

for attempt in 1..MAX_RETRIES:
    response = call_xero_api(endpoint)
    
    if response.status != 429:
        break
    
    retry_after = response.headers.get("Retry-After")
    if retry_after is not None:
        delay = int(retry_after) * 1000  # convert to ms
    else:
        delay = BASE_DELAY_MS * (2 ** (attempt - 1))  # exponential backoff
        delay += random_jitter(0, 1000)  # add jitter to avoid thundering herd
    
    log.warn(f"Xero API 429 — retrying in {delay}ms (attempt {attempt}/{MAX_RETRIES})")
    sleep(delay)
```

### Additional best practices

- **Rate limit awareness**: Xero's rate limits are per-app per-minute (typically 60 requests/minute for most endpoints, higher for some). Track request counts locally and pre-emptively throttle before hitting the limit.
- **Queue non-urgent requests**: For bulk or background operations, use a job queue with controlled concurrency to stay within rate limits.
- **Circuit breaker**: If 429s persist across multiple requests (indicating sustained overload), open a circuit breaker and fail fast for a cooldown period rather than repeatedly retrying all requests. This prevents cascading failures and wasted resources.
- **Monitoring & alerting**: Log all 429 occurrences with request metadata (endpoint, tenant ID, timestamp). Set up alerts if the 429 rate exceeds a threshold — this may indicate the need to request a higher rate limit from Xero or optimise your API usage patterns.
- **User feedback**: If this is a synchronous user-facing operation, communicate to the user that the request is being retried (e.g. "The service is temporarily busy, retrying..."). If all retries are exhausted, return a clear error message and suggest the user try again later.
