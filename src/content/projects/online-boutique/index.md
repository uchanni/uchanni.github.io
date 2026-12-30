---
title: Online Boutique 분산 모니터링
subtitle: 쇼핑몰 서비스 10개의 장애를 찾는 분산 모니터링
summary: Google의 공개 예제 쇼핑몰에 수집기와 대시보드를 붙였습니다. 상태 표시는 정상인데 상품이 열리지 않는 경우처럼, 감시가 놓친 장애의 원인을 찾아 고쳤습니다.
period: 2026.11 – 2026.12
team: 개인 · Kubernetes 3노드
role: 수집기, 장애 판정, 조회 API, 대시보드
result: 61초 동안 놓쳤던 결제 중단을 수정 후 재시험에서 19.1초 만에 탐지했습니다.
tech: [Python, FastAPI, SQLite, Kubernetes]
categories: [infra]
order: 3
coverLabel: 결제 장애 탐지 화면
coverFit: contain
cover: ./cover.png
coverAlt: 서비스 10개의 상태를 보여 주는 대시보드. 결제 서비스가 중단으로, 주문 서비스가 경고로 표시되어 있다.
links:
  - { label: 저장소, href: 'https://github.com/uchanni/BoutiqueMonitoring' }
  - { label: 결제 장애 미탐 수정, href: 'https://github.com/uchanni/BoutiqueMonitoring/commit/3e9f7175889653465f2646a8adc6cf613a28167b' }
---
