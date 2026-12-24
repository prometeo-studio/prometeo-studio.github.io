# Everything runs in Docker; nothing is installed on the host. The image is Node 24, pinned by digest.
IMAGE := node:24-slim@sha256:115c0283a4266dd3efe6c0cd3841738842d8fd66fb8b4fd2eebbaee2ff7d27b8
# Only for `make og`: it needs a browser.
BROWSER := mcr.microsoft.com/playwright/python@sha256:42e251ec3238672c931be6c3565ff279690ae072c3e22058128d0412494f6866
RUN = docker run --rm --user $(shell id -u):$(shell id -g) -v "$(CURDIR)":/site -w /site \
	-e HOME=/tmp -e ASTRO_TELEMETRY_DISABLED=1 -e npm_config_update_notifier=false $(if $(SITE),-e SITE=$(SITE)) \
	$(if $(BASE_PATH),-e BASE_PATH=$(BASE_PATH))

.DEFAULT_GOAL := help
.PHONY: help build preview check og shots clean

help: ## Show this help
	@grep -hE '^[a-zA-Z_-]+:.*## ' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*## "}; {printf "  %-10s %s\n", $$1, $$2}'

node_modules: package.json package-lock.json
	$(RUN) $(IMAGE) npm ci --no-audit --no-fund
	@touch node_modules

build: node_modules ## Build the site into dist/ (SITE=https://... BASE_PATH=/sub/ for another address)
	$(RUN) $(IMAGE) npm run --silent build

preview: build ## Serve dist/ on http://127.0.0.1:4173/
	$(RUN) -p 127.0.0.1:4173:4173 $(IMAGE) node scripts/serve.mjs dist 4173

check: node_modules ## Build for the root and for a subfolder and follow every link and image in both
	$(RUN) -e BASE_PATH=/ $(IMAGE) npm run --silent build
	$(RUN) -e BASE_PATH=/ $(IMAGE) npm run --silent check
	$(RUN) -e BASE_PATH=/some/sub/folder/ $(IMAGE) npm run --silent build
	$(RUN) -e BASE_PATH=/some/sub/folder/ $(IMAGE) npm run --silent check
	$(RUN) $(IMAGE) npm run --silent build

og: ## Redraw the pictures shown when a page is shared (public/og-*.png)
	docker run --rm --user $(shell id -u):$(shell id -g) -v "$(CURDIR)":/site -e HOME=/tmp $(BROWSER) sh -c "pip install -q --user playwright==1.49.1 2>/dev/null && python3 /site/scripts/og.py"

shots: ## Copy the launcher screenshots (made by `make e2e-showcase` in the launcher repository)
	rm -rf src/assets/shots
	mkdir -p src/assets
	cp -r ../prometeo-launcher/.e2e/report/web/app src/assets/shots

clean: ## Remove the build and the dependencies
	rm -rf dist .astro node_modules
