[English](en.md) · [简体中文](zh-Hans.md) · [繁體中文](zh-Hant.md) · [日本語](ja.md) · [한국어](ko.md) · [Español](es.md) · [Português (Brasil)](pt-BR.md) · [Français](fr.md) · [Deutsch](de.md) · [Italiano](it.md) · [Bahasa Indonesia](id.md)

# Attack on Titan · 3DS 에뮬레이터 패치

그래픽, 글자, 음성 및 프레임 속도 패치입니다. 게임과 버전을 확인하세요.

## 게임 선택

**에뮬레이터 전용이며 3DS 실기에서는 사용하지 마세요.**

- [진격의 거인 ~인류 최후의 날개~ ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/v0.3.1-beta/Wings-3DS.zip) · `00040000000DF800` · 얼굴의 밝은 얼룩 · 글자 사이 세로줄 (업데이트 후) → `Patcher.html`
- [진격의 거인 ~인류 최후의 날개~ CHAIN ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/v0.3.1-beta/Wings-CHAIN-3DS.zip) · `0004000000134500` · 얼굴의 밝은 얼룩 · 글자 사이 세로줄 → `Patcher.html` · [60 FPS β ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/fps60-beta.1/CHAIN-60FPS.zip)
- [진격의 거인 2 ~미래의 좌표~ ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/v0.3.1-beta/Future-Coordinates-3DS.zip) · `00040000001AA200` · 검은 화면 · 글자 사이 세로줄 → `Patcher.html` · [60 FPS β ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/fps60-beta.1/MNZ-60FPS.zip)
- [Escape from Certain Death ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/v0.3.1-beta/Escape-from-Certain-Death-3DS.zip) · `00040000001AE100` · 대사 누락 및 시작 시 GPU 오류 → `JFS.html`

**[60 FPS β](../FPS60/README.md)** · 그래픽 수정이 포함된 지정 중국어 테스트판 전용입니다. 속도는 100%로 설정하세요.

[JFS.html · Escape from Certain Death · EN / 中文](../JFS/README.md)

## 그래픽 및 글자 · Patcher.html

[자주 묻는 질문과 해결 방법](#faq) · [호환성 목록](#compatibility) · [제거 및 복구](#recovery) · [렌더링 오류 원인](#rendering) · [알려진 문제와 개발 계획](#roadmap)

## 5× · Citra

고해상도에서 글자 사이에 생기는 선을 줄입니다. 모든 언어에 적용되며 CHAIN과 미래의 좌표는 본편과 업데이트판, 초대작은 업데이트판만 지원합니다. 통합 IPS 하나만 사용하세요.

![5× · Citra](glyphs.png)

양쪽 모두 내부 해상도 5배입니다. 화살표 위의 글자 경계를 비교해 보세요. 왼쪽은 수정 전, 오른쪽은 수정 후입니다. 글꼴과 자간은 그대로입니다.

- **진격의 거인 ~인류 최후의 날개~** · `00040000000DF800`
- **진격의 거인 ~인류 최후의 날개~ CHAIN** · `0004000000134500`
- **진격의 거인 2 ~미래의 좌표~** · `00040000001AA200`

[Patcher.html](../Patcher.html) · 게임을 선택하고 복호화된 .3ds 또는 .cci를 연 뒤 수정본이나 code.ips를 저장하세요.

## IPS

에뮬레이터를 종료하고 IPS를 code.ips로 바꿔 사용자 폴더에 넣으세요. 패치된 ROM과 함께 쓰지 마세요.

`load/mods/<Title ID>/code.ips`

- 진격의 거인 ~인류 최후의 날개~ · [업데이트 전](../patches/The-Last-Wings-of-Mankind-Base.ips) / [업데이트 후](../patches/The-Last-Wings-of-Mankind-Update.ips)
- 진격의 거인 ~인류 최후의 날개~ CHAIN · [업데이트 전](../patches/The-Last-Wings-of-Mankind-CHAIN-Base.ips) / [업데이트 후](../patches/The-Last-Wings-of-Mankind-CHAIN-Update.ips)
- 진격의 거인 2 ~미래의 좌표~ · [업데이트 전](../patches/Attack-on-Titan-2-Future-Coordinates-Base.ips) / [업데이트 후](../patches/Attack-on-Titan-2-Future-Coordinates-Update.ips)

<a name="faq"></a>

## 자주 묻는 질문과 해결 방법

- 적용할 수 없습니다. 선택한 게임과 패치 전 파일을 확인하세요.
- 변화가 없으면 한 가지 방법만 사용하세요. IPS는 사용자 폴더의 `load/mods/<Title ID>/code.ips`와 로그의 “patching code.bin”을 확인하고 상태 저장을 불러오지 말고 재시작하세요.
- Android에서 CIA 설치는 필요 없습니다. 메모리가 부족하면 PC에서 사본을 만드세요. IPS 지원 여부도 확인하세요.

<a name="compatibility"></a>

## 호환성 목록

- 세 작품 모두 일본판 기본 프로그램과 업데이트 한 종류를 테스트했습니다. 실행 파일이 같은 번역판은 패치를 공유합니다. 별도 업데이트가 우선되면 해당 IPS를 사용하세요.

| 3DS | Title ID | IPS |
|---|---|---|
| 진격의 거인 ~인류 최후의 날개~ | 00040000000DF800 | 업데이트 전 / 업데이트 후 |
| 진격의 거인 ~인류 최후의 날개~ CHAIN | 0004000000134500 | 업데이트 전 / 업데이트 후 |
| 진격의 거인 2 ~미래의 좌표~ | 00040000001AA200 | 업데이트 전 / 업데이트 후 |

- Windows Citra Nightly 2104 진단 빌드와 Vulkan으로 도입부만 확인했습니다. Android, MMJ, Azahar, OpenGL은 미검증입니다. 3DS 실기에는 설치하지 마세요.

<a name="recovery"></a>

## 제거 및 복구

- 에뮬레이터를 종료하고 저장 데이터를 백업하세요. ROM은 원본을 실행하고 정상 작동할 때까지 수정본을 보관하세요.
- IPS는 추가한 code.ips만 mods 밖으로 옮기세요. 기존 파일은 백업에서 복원하고 재시작 후 게임 안에서 저장을 불러오세요. 저장 폴더를 삭제하지 마세요.

<a name="rendering"></a>

## 렌더링 오류 원인

- 첫 작품과 CHAIN은 광원 효과 축소 시 필터 선택 오류로 에렌의 얼굴에 밝은 블록이 생깁니다. 선형 필터링으로 광원 효과를 유지합니다.
- 후속작은 보조 렌더링에 이전 깊이 버퍼가 남아 화면을 가릴 수 있습니다. 보조 단계에서 깊이 연결을 풀고 주 단계에서 복원합니다.

[research.md](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/blob/main/docs/research.md)

<a name="roadmap"></a>

## 알려진 문제와 개발 계획

- 강한 역광에서 안개가 남을 수 있습니다. 미인식 환경에서는 원래 렌더링을 유지합니다. 후반 임무는 미검증입니다.
- Android IPS 로딩, PC Azahar, OpenGL, 후반 임무를 테스트할 예정입니다. 장면, 버전, GPU, 해상도, 적용 방식을 알려 주세요. 게임 및 저장 파일은 첨부하지 마세요.

[GitHub Issues](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/issues/new/choose)
