.PHONY: site serve test docker pages deploy-pages

site:
	python3 scripts/build_site.py --out _site

serve:
	./scripts/serve.sh

test:
	cd scripts && python3 -m unittest -v

docker:
	docker build -t project-page . && docker run --rm -p 8080:80 project-page

pages:
	./scripts/build_pages.sh

deploy-pages:
	./scripts/deploy_pages.sh
