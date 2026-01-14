# Test Strategy – Yahoo Finance Automation Framework

## 1. Purpose
This document defines the test strategy for the **Playwright Yahoo Finance Automation Framework**.

The goal of this project is to demonstrate **real-world automation testing practices** commonly used in **finance and data-driven applications**, including:
- UI end-to-end testing
- API testing
- UI ↔ API data consistency validation
- Lightweight performance testing
- Continuous Integration execution

This strategy is intentionally designed for a **public, portfolio-quality repository**.

---

## 2. Scope

### 2.1 In Scope
The following areas are covered by automated tests:

#### UI Testing
- Public Yahoo Finance pages
- Stock search functionality
- Stock quote pages
- Price display and market data visibility
- Chart rendering and time range selection
- Market movers pages (gainers / losers)

#### API Testing
- Public market data endpoints used by Yahoo Finance
- Quote retrieval APIs
- Chart and historical price APIs
- Response structure and required fields
- Error handling for invalid symbols

#### Integration Testing
- Validation that key market data displayed in the UI
  matches data returned by API endpoints
- Price comparison with acceptable tolerance

#### Performance Testing
- Controlled and ethical API load testing
- Response time validation under limited concurrent requests

---

## 3. Out of Scope
The following are explicitly excluded:

- Authentication or login-based features
- Trading, buying, or selling functionality
- User accounts or personalized dashboards
- Aggressive or high-volume load testing
- Any private or paid APIs

---

## 4. Test Types

### 4.1 Smoke Tests
- Basic UI availability
- Core API health checks
- Executed on every CI run

### 4.2 UI End-to-End Tests
- Simulate real user interactions
- Validate UI behavior and data visibility
- Cross-browser execution

### 4.3 API Tests
- Validate HTTP status codes
- Validate required response fields
- Validate data types and basic business rules

### 4.4 Integration Tests
- Cross-layer validation (UI vs API)
- Ensure data consistency across systems

### 4.5 Performance Tests
- Measure API response times
- Validate performance thresholds
- Designed to be lightweight and respectful of public services

---

## 5. Test Environment

| Environment | Description |
|------------|-------------|
| Production | Public Yahoo Finance website and public APIs |

> Note: Only publicly accessible, non-authenticated endpoints are used.

---

## 6. Test Data Strategy
- Stock symbols such as AAPL, MSFT, TSLA are used
- No sensitive or personal data is involved
- Market data is treated as dynamic and validated accordingly

---

## 7. Automation Tools & Framework

- **Playwright (JavaScript)** for UI and API testing
- Node.js runtime
- Playwright APIRequestContext for API validation
- GitHub Actions for CI execution
- HTML reports for test results

---

## 8. Test Execution Strategy

### Local Execution
- Developers can execute UI, API, or performance tests independently
- Environment variables control base URLs

### CI Execution
- Smoke tests executed on pull requests
- Full regression suite executed on main branch
- Test reports uploaded as CI artifacts

---

## 9. Risks & Mitigations

| Risk | Mitigation |
|----|----|
| Dynamic market data | Validate ranges and presence, not exact values |
| API rate limiting | Limit request volume and concurrency |
| UI changes | Use resilient selectors and assertions |
| Public service instability | Retry logic and graceful failure handling |

---

## 10. Ethical Considerations
- Tests are designed to avoid excessive load
- Performance tests use minimal concurrency
- No attempt is made to bypass protections or restrictions
- This project is for educational and demonstration purposes only

---

## 11. Success Criteria
This project is considered successful if it demonstrates:
- Clean and maintainable automation code
- Realistic test coverage for a finance application
- Reliable execution in CI
- Clear documentation and professional structure
