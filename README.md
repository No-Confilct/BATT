# 🎫 BATT - 암표 방지 문화를 선도하는 예매 플랫폼

![img](./img/batt_main_preview.png)

- 배포 URL : https://i13a506.p.ssafy.io/

<br>

## 프로젝트 소개

- 공연과 문화생활을 공정하게 즐기고, 사용하지 못하는 티켓을 안전하게 양도·경매할 수 있는 플랫폼입니다.
- SSE 기술을 활용한 실시간 경매 조회 기능을 통해 입찰가 변동과 낙찰 현황을 즉시 확인하고 참여할 수 있습니다.
- 개인 프로필 페이지에서 참여한 공연 후기, 보유한 컬처코인 등을 관리하고, 판매(양도)하고 싶은 티켓을 등록할 수 있습니다.
- Toss API로 공연 티켓을 간편·안전하게 결제할 수 있으며, 본인인증 절차를 통해 예매한 티켓을 안전하게 활성화하고, 모바일 QR 코드 입장으로 공연 당일 빠르고 편리하게 관람할 수 있습니다.

<br>

## `No Conflict` 팀원 구성

<div align="center">

|                                                                 팀장 / BE                                                                 |                                                            FE / Mobile                                                             |                                                                FE / Mobile                                                                |
| :---------------------------------------------------------------------------------------------------------------------------------------: | :--------------------------------------------------------------------------------------------------------------------------------: | :---------------------------------------------------------------------------------------------------------------------------------------: |
|    [<img src="https://avatars.githubusercontent.com/u/88239689?v=4" height=150 width=150> <br/> @Bumnote](https://github.com/Bumnote)     | [<img src="https://avatars.githubusercontent.com/u/78808933?v=4" height=150 width=150> <br/> @juhye87](https://github.com/juhye87) | [<img src="https://avatars.githubusercontent.com/u/102725077?v=4" height=150 width=150> <br/> @Naling1225](https://github.com/Naling1225) |
|                                                                **김용범**                                                                 |                                                             **김주혜**                                                             |                                                                **김나영**                                                                 |
|                                                                  **BE**                                                                   |                                                               **FE**                                                               |                                                                 **Infra**                                                                 |
| [<img src="https://avatars.githubusercontent.com/u/128020138?v=4" height=150 width=150> <br/> @justlikesh](https://github.com/justlikesh) | [<img src="https://avatars.githubusercontent.com/u/195264064?v=4" height=150 width=150> <br/> @ybt107](https://github.com/ybt107)  |   [<img src="https://avatars.githubusercontent.com/u/172126044?v=4" height=150 width=150> <br/> @Hemeiron](https://github.com/Hemeiron)   |
|                                                                **김승호**                                                                 |                                                             **연지윤**                                                             |                                                                **김서원**                                                                 |

</div>

<br>

## 1. 개발 환경

- Front : React, Vite, TypeScript, React Query, Recoil
- Back-end : Spring Boot, Spring Data JPA, Querydsl, PostgreSQL, Redis
- 버전 및 이슈관리 : Gitlab, Jira
- 협업 툴 : Discord, Notion
- 서비스 배포 환경 : AWS EC2, AWS RDS, Docker, Nginx, Jenkins CI/CD
- 디자인: [Figma](https://www.figma.com/design/pZKd7c4FbVKbZ53znpoWzA/A506?node-id=2-2&p=f&t=dClHtF36TljvKVul-0)

<br>

## 2. 채택한 개발 기술과 브랜치 전략

<br>

<br>

## 3. 역할 분담

### 🐯 김용범

<br>

### 👻 김승호

#### 담당 역할 : 백엔드 개발

- 공연 관리 시스템 : 공연 정보 조회, 상세 정보, 공연 목록 조회
- 좌석 예매 시스템 : 좌석 선택, 임시 점유, 해제 기능
- 결제 시스템 : 토스페이먼츠 연동, 결제 승인/취소 처리

<br>

### 😎 김주혜

<br>

### 🐬 김나영

<br>

### 😀 연지윤

<br>

### 😃 김서원

<br>

## 4. 개발 기간 및 작업 관리

### 개발 기간

- 전체 개발 기간 : 2025-07-01 ~ 2025-08-18
- 기획 및 설계 : 2025-07-01 ~ 2025-07-15
- UI 구현 : 2025-07-12 ~ 2025-07-15
- 기능 구현 : 2025-07-16 ~ 2025-08-17

<br>

### 작업 관리

<br>

## 5. 신경 쓴 부분

### 1. 토스페이먼츠 외부 API 연동 및 안정성 확보

- Java HTTP Client 직접 활용: Spring WebClient 대신 순수 Java HTTP Client로 토스 API 연동
- 중복 결제 방지: S008 에러 감지 시 checkPaymentStatus() 메서드로 결제 상태 재확인
- Base64 인증: Base64.getEncoder().encodeToString(SECRET_KEY.getBytes())로 인증 헤더 생성
- 예외 처리: API 호출 실패 시 false 반환으로 안전한 fallback

### 2. 좌석 임시 점유 시스템의 Redis 활용

- SeatRedisService 구현: Redis를 활용한 좌석 임시 점유 관리
- TTL 설정: Duration.ofMinutes(10)로 10분간 임시 점유 유지
- Redis와 DB 연계: determineAvailability()에서 Redis 점유 상태와 DB 예약 상태 통합 검증

### 3. 복잡한 좌석 가용성 판단 로직

- 다중 상태 검증: CONFIRMED, TRANSFER_PENDING, Redis 임시 점유 상태를 모두 고려
- 실시간 가용성 확인: 각 좌석마다 개별적으로 가용 여부 계산
- Stream API 활용: seats.stream().map().toList()로 좌석 리스트 변환

### 4. 결제 프로세스의 중복 방지

- 멱등성 보장: findByPaymentKey()로 기존 결제 확인 후 중복 시 기존 결과 반환
- 트랜잭션 관리: @Transactional로 결제 프로세스 원자성 보장

### 5. 공연 상태 자동 업데이트 스케줄러

- @Scheduled 활용: 설정값 기반 주기적 공연 상태 업데이트
- 청크 단위 처리: batchSize로 대량 데이터를 작은 단위로 나누어 처리
- 동적 상태 파싱: Arrays.stream().map().collect()로 검색 조건 파싱

<br>

## 6. 페이지별 기능

<br>

## 7. 트러블 슈팅

<br>

## 8. 개선 목표

<br>

## 9. 프로젝트 후기

### 🐯 김용범

<br>

### 👻 김승호

항상 개발 공부는 혼자 진행해왔고 누군가의 피드백 또한 받아본 적 없었지만, 공통 프로젝트를 진행하면서 기능 하나를 완성할 때마다 서로의 코드에 대해 피드백을 하며 성장할 수 있었습니다.

내가 짠 코드를 설명하고, 동료 개발자가 짠 코드에 대한 설명을 들으면서 코드 작성 습관과 불필요한 로직 제거, 보다 효율적인 구현 방법에 대해 항상 고민하게 되었습니다.

이러한 협업과 코드 리뷰 과정을 통해 실력이 크게 향상된 것 같아 매우 즐거웠고, 혼자서는 발견하지 못했을 개선점들을 찾을 수 있어 뜻깊은 경험이었습니다.

<br>

### 😎 김주혜

<br>

### 🐬 김나영

<br>

### 😀 연지윤

<br>

### 😃 김서원
