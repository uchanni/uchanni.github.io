---
title: SkyDetect Infrastructure
subtitle: AI 서버 장애와 복구를 직접 측정한 클라우드 인프라
summary: SkyDetect를 개인 클라우드 환경에 다시 구축했습니다. AI 서버를 두 구역에 나눠 두고, 한 대를 강제로 멈춰 새 분석 요청이 언제 다시 성공하는지 측정했습니다.
period: '2026.12'
team: 개인 · GCP 시험 환경
role: Terraform 인프라 구축, 장애·부하·복구 실험
result: 서버를 멈춘 뒤 새 요청이 성공하기까지 53–64초(3회), 정상 서버 2대로 돌아오기까지 10분 42–50초가 걸렸습니다.
tech: [Terraform, Google Cloud, Nginx, Spring Session, Conftest, GitHub Actions]
categories: [infra]
order: 2
coverLabel: 장애 주입 전후 요청 기록
coverFit: contain
cover: ./cover.png
coverAlt: 장애 주입 전후 타임라인. 서버 1대일 때는 약 15분 동안 요청이 실패했고, 2대일 때는 60초 뒤 새 요청이 성공했다.
links:
  - { label: 저장소, href: 'https://github.com/uchanni/skydetect-infra' }
---
