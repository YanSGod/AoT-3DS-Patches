[English](en.md) · [简体中文](zh-Hans.md) · [繁體中文](zh-Hant.md) · [日本語](ja.md) · [한국어](ko.md) · [Español](es.md) · [Português (Brasil)](pt-BR.md) · [Français](fr.md) · [Deutsch](de.md) · [Italiano](it.md) · [Bahasa Indonesia](id.md)

# 오프라인 ROM 패치 도구

[자주 묻는 질문과 해결 방법](#faq) · [호환성 목록](#compatibility) · [제거 및 복구](#recovery) · [렌더링 오류 원인](#rendering) · [알려진 문제와 개발 계획](#roadmap)

**SHA-256이 일치하는 파일만 지원합니다. 에뮬레이터 전용이며 3DS 실기에서는 사용하지 마세요.**

- **진격의 거인 ~인류 최후의 날개~** · `00040000000DF800`
- **진격의 거인 ~인류 최후의 날개~ CHAIN** · `0004000000134500`
- **진격의 거인 2 ~미래의 좌표~** · `00040000001AA200`

1. [Patcher.html](../Patcher.html) → **ROM 선택**  (.3ds / .cci)
2. 보유한 파일을 선택하세요. 이 기기에서만 처리됩니다. 원본을 보관하고 다른 이름으로 저장하세요.
3. 파일 확인 중 → **패치된 사본 저장**
4. IPS 없이 새 사본을 실행하세요. 복원하려면 원본을 여세요. Windows Citra Vulkan에서 테스트했으며 Android는 미검증입니다.

## IPS

대신 IPS를 사용할 수도 있습니다. SHA-256을 확인하고 에뮬레이터를 종료한 후 해당 IPS를 사용자 폴더에 넣으세요. 두 방법을 함께 사용하지 마세요.

`load/mods/<Title ID>/code.ips`

- 진격의 거인 ~인류 최후의 날개~ · SHA-256 [7a570039](../patches/The-Last-Wings-of-Mankind.ips)
- 진격의 거인 ~인류 최후의 날개~ CHAIN · SHA-256 [7e3bc306](../patches/The-Last-Wings-of-Mankind-CHAIN.ips)
- 진격의 거인 2 ~미래의 좌표~ · SHA-256 [45ed50c9](../patches/Attack-on-Titan-2-Future-Coordinates-45ed50c9.ips) / [e875ec67](../patches/Attack-on-Titan-2-Future-Coordinates-e875ec67.ips)

⚠ 지원하지 않거나 이미 수정된 파일입니다. 버전을 확인하세요. 읽기 또는 검증에 실패했습니다. 최신 PC 브라우저를 사용하세요.

[SHA-256](../README.md#sha-256) · [IPS](../README.md#ips)

<a name="faq"></a>

## 자주 묻는 질문과 해결 방법

- 파일이 거부되면 원본 .3ds 또는 .cci의 전체 SHA-256을 확인하세요. 중복 적용하거나 CIA의 확장자만 바꾸지 마세요.
- 변화가 없으면 한 가지 방법만 사용하세요. IPS는 사용자 폴더의 `load/mods/<Title ID>/code.ips`와 로그의 “patching code.bin”을 확인하고 상태 저장을 불러오지 말고 재시작하세요.
- Android에서 CIA 설치는 필요 없습니다. 메모리가 부족하면 PC에서 사본을 만드세요. IPS 지원 여부도 확인하세요.

<a name="compatibility"></a>

## 호환성 목록

- 표에는 원본 SHA-256 앞 8자리만 표시됩니다. 전체 64자리를 비교하세요. Title ID가 같아도 목록에 없는 파일은 미검증입니다.

| 3DS | SHA-256 | Patcher.html / IPS |
|---|---|---|
| 진격의 거인 ~인류 최후의 날개~ | 7a570039 | Patcher.html / IPS |
| 진격의 거인 ~인류 최후의 날개~ CHAIN | 7e3bc306 | Patcher.html / IPS |
| 진격의 거인 2 ~미래의 좌표~ | 45ed50c9 | Patcher.html / IPS |
| 진격의 거인 2 ~미래의 좌표~ | e875ec67 | IPS 전용 |

- Windows Citra Nightly 2104 진단 빌드와 Vulkan으로 도입부만 확인했습니다. Android, MMJ, Azahar, OpenGL은 미검증입니다. 3DS 실기에는 설치하지 마세요.

[SHA-256](https://github.com/YanSGod/AoT-3DS-Rendering-Fix#sha-256)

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
