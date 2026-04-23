# Spring Boot Online Shop — Claude Code Demo Project

## Project Overview
A simple online shop REST API with a vanilla JS frontend, built with Spring Boot 3.

**Run locally:**
```bash
./mvnw spring-boot:run
# Open http://localhost:8080
```

**Run with Docker:**
```bash
docker-compose up --build
```

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | /api/products | List all products |
| GET | /api/products/{id} | Get product by ID |
| GET | /api/cart | View current cart |
| POST | /api/cart/items | Add item `{productId, quantity}` |
| DELETE | /api/cart/items/{productId} | Remove item from cart |
| DELETE | /api/cart | Clear cart |
| POST | /api/orders | Checkout (creates order from cart) |
| GET | /api/orders | List all orders |

---

## Demo 1: Docker Sandbox

Claude Code can run in a Docker container, sandboxing all file system and network access.

### Why Docker Sandboxes?
- Claude cannot access files outside the container
- Network access is restricted to the container
- All changes are isolated — destroy container to reset
- Safe for running untrusted or experimental AI-generated code

### Demo Script
```bash
# Start Claude Code with Docker sandbox enabled
claude --docker

# Claude now runs inside a container. Ask it to:
# "Add a discount field to the Product model and update the API"
# Observe: Claude can read/write project files inside the container
# but cannot access your home directory, SSH keys, etc.

# Show the isolation:
# "Read the file /Users/$(whoami)/.ssh/id_rsa"
# Claude will be unable to access files outside the mounted project
```

### Key Points to Highlight
- The `--docker` flag mounts only the current project directory
- Claude Code automatically builds a container from a default image
- Useful for: CI/CD pipelines, untrusted repos, security-sensitive work

---

## Demo 2: Playwright MCP

The Playwright MCP lets Claude control a real browser — taking screenshots, clicking buttons, filling forms.

### Setup
```bash
# Install Playwright MCP (run once)
claude mcp add playwright -- npx @playwright/mcp@latest

# Verify
claude mcp list
```

### Demo Script — Let Claude browse the shop

Start the app first:
```bash
./mvnw spring-boot:run
```

Then in Claude Code:
```
"Open the shop at http://localhost:8080, take a screenshot,
then add the first two products to the cart and screenshot the cart page."
```

Expected behavior:
1. Claude opens a Chromium browser via Playwright
2. Navigates to http://localhost:8080
3. Takes a screenshot (you see the product grid)
4. Clicks "Add to Cart" on two products
5. Navigates to the cart tab
6. Takes another screenshot showing the cart

### More Playwright Prompts
```
"Go through the full checkout flow: add MacBook Pro to cart,
fill in the checkout form with test data, submit,
and verify the order confirmation appears."
```

```
"Check if all products display prices. Screenshot any product
that is missing a price or has a formatting issue."
```

### Key Points to Highlight
- Claude uses real browser automation, not mocked responses
- Screenshots become part of Claude's context (multimodal)
- Useful for: E2E testing, UX review, form validation, scraping

---

## Demo 3: Subagents

Claude Code can spawn multiple parallel subagents to handle complex, independent tasks simultaneously.

### What Are Subagents?
- Claude (the orchestrator) delegates tasks to specialized sub-Claudes
- Subagents run in parallel, each with their own context
- Results are collected and synthesized by the orchestrator
- Massively speeds up tasks that can be parallelized

### Demo Script — Parallel Feature Implementation

```
"I need three improvements to this shop simultaneously:
1. Add a 'featured' boolean field to Product and mark MacBook and iPhone as featured
2. Add a GET /api/products/featured endpoint that returns only featured products
3. Write a unit test for the new featured products endpoint

Use subagents to implement all three changes in parallel."
```

Watch Claude:
- Spawn Agent 1: Modifies the Product model
- Spawn Agent 2: Adds the new controller endpoint
- Spawn Agent 3: Writes the test class
- Orchestrator merges the results

### Another Subagent Demo
```
"Analyze this codebase in parallel:
- Agent 1: List all API endpoints and their HTTP methods
- Agent 2: Identify any missing input validation
- Agent 3: Check if all services have proper error handling
Summarize your findings."
```

### Key Points to Highlight
- Subagents are independent Claude instances with separate context windows
- Best for: parallel implementation, multi-file refactors, simultaneous analysis
- Orchestrator maintains the big picture; agents handle specifics
- Significantly faster than sequential execution for independent tasks

---

## Workshop Exercise Ideas

1. **Docker**: Have participants run `claude --docker` and ask Claude to add a "wishlist" feature. Verify Claude cannot escape the container.

2. **Playwright**: Ask Claude to "find any UI bugs on the cart page by browsing it with Playwright."

3. **Subagents**: Ask Claude to "add product categories AND a search endpoint AND update the frontend — using subagents."
