// @ts-nocheck
import { error } from '@sveltejs/kit';

const galleryImages = [
    "8월근무요청현황보기.png",
    "9월근무요청현황보기.png",
    "공지사항목록.png",
    "공지사항상세보기.png",
    "그룹대시보드.png",
    "근무요약.png",
    "근무요청취소하기.png",
    "근무표.png",
    "내정보보기.png",
    "로그인성공.png",
    "문장정리완료.png",
    "반려사유.png",
    "비밀번호변경.png",
    "시작화면.png",
    "인수인계 확인.png",
    "인수인계기록함.png",
    "인수인계등록완료.png",
    "인수인계작성.png",
    "자료첨부.png",
    "출근완료.png",
    "퇴근완료.png",
    "홈화면.png",
    "희망근무요청승인.png",
    "희망근무일정요청.png",
    "AI문장정리.png"
];

const projects = [
    {
        slug: 'rhythm-game-ai',
        title: 'AI 음악 생성 리듬게임',
        summary: 'AI 음악 생성과 4레인 리듬게임의 완전한 통합 시스템입니다. AI 생성 모드와 Favorite Box 모드를 통해 다양한 음악을 게임화합니다.',
        mainDiagram: { title: '인게임 스크린샷', src: '/projects/in_game.png' },
        description: `AI 음악 생성과 4레인 리듬게임의 완전한 통합 시스템으로, 100% 완성된 상용급 게임입니다. HackerPoet/Composer 기반의 실시간 음악 생성 모드와 MP3/MIDI/WAV 파일을 자동 분석하여 게임화하는 Favorite Box 모드를 제공합니다. 4레인 키보드 매핑(A, S, D, Space)과 피아노 키 스타일 노트, 강렬한 파티클 및 링 확장 효과를 통해 몰입감 있는 게임 경험을 선사합니다. 지능형 음악 분석 기능으로 다중 형식 파일을 지원하며, SHA256 기반 캐싱으로 중복 분석을 방지하고 실시간 비트맵을 생성합니다. Python FastAPI 서버와 C# WPF 클라이언트의 하이브리드 아키텍처로 구현되었으며, 60FPS의 안정적인 프레임레이트와 낮은 입력/오디오 지연을 자랑합니다.`,
        systemArchitecture: `┌─────────────────┐    HTTP    ┌──────────────────┐
│ WPF Game Client │ ←────────→ │ FastAPI AI Server│
│ (4-Lane Engine) │            │ (Music Generator)│
└─────────────────┘            └──────────────────┘
         │                              │
         ▼                              ▼
┌─────────────────┐            ┌──────────────────┐
│ FavoriteBoxMgr  │            │ AI Music Engine  │
│ - MP3 Analysis  │            │ - HackerPoet     │
│ - MIDI Analysis │            │ - MIDI Export    │ 
│ - WAV Analysis  │            │ - Beatmap Gen    │
│ - SHA256 Cache  │            └──────────────────┘
└─────────────────┘
         │
         ▼
┌─────────────────┐
│ 4-Lane Renderer │
│ - Piano Notes   │
│ - Particle FX   │
│ - Ring Effects  │
│ - NAudio System │
└─────────────────┘`,
        keyFeatures: [
            { title: '듀얼 음악 모드', description: 'AI 생성 모드(HackerPoet/Composer 기반 실시간 음악 생성)와 Favorite Box 모드(MP3/MIDI/WAV 파일 자동 분석 및 게임화)를 통해 다양한 음악을 즐길 수 있습니다.' },
            { title: '4레인 게임 시스템', description: 'A, S, D, Space 키보드 매핑, 피아노 키 스타일의 현대적 노트 디자인, 강렬한 파티클 시스템과 링 확장 효과를 제공합니다.' },
            { title: '지능형 음악 분석', description: 'MP3, MIDI, WAV 등 다중 형식 파일을 자동 분석하고, SHA256 기반 캐싱으로 중복 분석을 방지하며, 실시간으로 4레인 게임 패턴을 생성합니다.' },
            { title: '고성능 게임 엔진', description: 'Perfect/Good/Miss 판정 시스템, 콤보 시스템, 4레인 히트 감지, 60FPS의 부드러운 애니메이션, 낮은 입력 지연(<8ms) 및 오디오 지연(<5ms)을 달성했습니다.' },
            { title: '오디오 시스템', description: 'NAudio 기반으로 WAV, MP3, OGG 파일 재생을 지원하며, 실시간 믹싱, 저지연 재생, 볼륨 제어 및 페이드 효과를 제공합니다.' },
            { title: '하이브리드 아키텍처', description: 'C# WPF 클라이언트와 Python FastAPI 서버가 효율적으로 연동되어 AI 음악 생성 및 게임 로직을 처리합니다.' }
        ],
        techStack: ["C#", "WPF", ".NET 8.0", "NAudio", "Python", "FastAPI", "HackerPoet/Composer", "PyTorch", "python-midi", "System.Text.Json", "HttpClient", "System.Security.Cryptography"],
        gallery: [
            '/projects/ai_generation.png',
            '/projects/in_game.png',
            '/projects/select_music.png',
            '/projects/setting.png'
        ]
    },
    {
        slug: 'dasibom',
        title: '다시봄',
        summary: 'AI 기반 지능형 CCTV 영상 분석 및 검색 시스템입니다. 대규모 영상 데이터를 분석하여 특정 객체나 상황을 신속하게 찾아냅니다.',
        mainDiagram: { title: '시스템 아키텍처', src: '/projects/다시봄_시스템아키텍쳐.png' },
        description: '"다시 봄"은 수많은 CCTV 영상 속에서 필요한 정보를 다시 찾아볼 수 있게 하는 강력한 AI 시스템입니다. 2,000대 이상의 카메라에서 수집된 영상을 YOLOv8, Vision Transformer 등 최신 AI 모델로 분석하여 객체를 탐지하고, 자연어 질의를 통해 원하는 장면을 즉시 검색할 수 있습니다. 또한, GIS와 연동된 객체 추적, 동선 예측 기능으로 공공 안전 및 재난 대응 능력을 한 단계 끌어올리는 것을 목표로 합니다.',
        keyFeatures: [
            { title: '대규모 영상 데이터 처리', description: '2,000대 이상의 CCTV 카메라 영상을 통합하여 실시간으로 처리하고 분석합니다.' },
            { title: '고성능 AI 객체 탐지', description: 'YOLOv8, DETR, Vision Transformer 모델을 활용하여 사람, 차량 등 특정 객체를 정확하게 탐지하고 분류합니다.' },
            { title: '자연어 기반 영상 검색', description: '"빨간 옷을 입은 사람 찾아줘"와 같은 일상적인 언어로 원하는 영상 장면을 검색할 수 있습니다.' },
            { title: '지능형 객체 추적', description: 'GIS 데이터와 연동하여 특정 객체의 이동 경로를 추적하고, 예상 동선을 예측하여 보여줍니다.' },
            { title: '실시간 경보 및 연동', description: '이상 상황 발생 시, 공공 안전 데이터베이스 및 긴급 대응 시스템에 즉시 알림을 전송합니다.' }
        ],
        techStack: ["YOLOv8", "DETR", "Vision Transformer", "GIS", "Map API", "Natural Language Processing"],
        gallery: ['/projects/다시봄_시스템아키텍쳐.png', '/projects/아키텍쳐.png']
    },

    {
        slug: 'mallang-diary',
        title: '말랑일기',
        summary: 'AI가 아이의 목소리를 분석하여 아이의 시점에서 일기를 써주는 음성 기록 서비스입니다.',
        mainDiagram: { title: '시스템 아키텍처', src: '/projects/말랑일기_아키텍쳐.png' },
        description: '아이들의 불완전하고 짧은 문장 속에 담긴 소중한 순간들을 놓치지 않기 위해 기획되었습니다. 부모와 아이의 대화를 녹음하면, AI(Whisper, GPT)가 아이의 발화 구간을 정확히 찾아내 텍스트로 변환하고, 아이의 시점에서 감성적인 일기를 자동으로 생성합니다. 바쁜 부모님들이 아이의 하루와 성장을 더 깊이 이해하고 공감할 수 있도록 돕는 따뜻한 기술입니다.',
        keyFeatures: [
            { title: '음성 기반 일기 작성', description: 'WPF(C#) 클라이언트 앱을 통해 아이와의 대화를 간편하게 녹음합니다.' },
            { title: 'AI 자동 텍스트 변환 및 요약', description: 'C++ 서버를 거쳐 Python AI 모듈이 Whisper로 음성을 텍스트로 변환하고, GPT가 핵심 내용을 아이의 시점에서 일기로 재구성합니다.' },
            { title: '일기 관리 및 보관', description: '생성된 일기를 날짜별로 확인하고, 사진을 첨부하여 MariaDB에 안전하게 보관할 수 있습니다.' },
            { title: '자연어 처리 기술', description: '아이의 짧고 불완전한 문장을 이해하고, 자연스러운 일기 형식의 문장으로 생성하는 AI 기술을 적용했습니다.' }
        ],
        techStack: ["C#", "WPF", "C++", "Python", "Whisper", "GPT", "MariaDB"],
        gallery: ['/projects/말랑일기_아키텍쳐.png', '/projects/mallang_logo (1).png']
    },
    {
        slug: 'harugori',
        title: '하루고리 (Harugori)',
        summary: '현장의 복잡한 교대 근무 스케줄링을 자동화합니다. 근무자 개별 요청 및 근태 현황을 통합 관리하는 플랫폼을 구축하여 관리자의 부담을 줄이고 교대 근무자의 만족도와 효율성을 제고합니다.',
        mainDiagram: { title: '시스템 구조도', src: '/projects/harugori-architecture.png' },
        description: '하루고리는 복잡하고 까다로운 교대근무 환경의 문제를 해결하기 위해 탄생했습니다. 관리자는 수많은 근무자의 개별 요청과 예상치 못한 변수를 조율해야 하는 부담을 안고 있으며, 근무자는 자신의 필요가 반영되지 않는 스케줄에 불만을 느끼기 쉽습니다. 이 프로젝트는 스케줄링 자동화, 요청 기반의 유연한 조정, 그리고 명확한 근태 현황 공유를 통해 모두의 효율과 만족도를 높이는 것을 목표로 합니다.',
        keyFeatures: [
            { title: '자동 스케줄링', description: '사전 정의된 규칙과 근무자 요청에 따라 최적의 근무 스케줄을 자동으로 생성합니다.' },
            { title: '유연한 근무 요청', description: '근무자가 앱을 통해 휴무, 특정 근무일 등을 직접 요청하고 관리자가 승인/반려할 수 있습니다.' },
            { title: '실시간 현황 공유', description: '모든 팀원이 확정된 근무표와 공지사항을 실시간으로 확인하고 공유합니다.' },
            { title: 'AI 기반 인수인계', description: 'AI가 인수인계 텍스트를 간결하게 요약하여 중요 정보 전달의 효율성을 높입니다.' }
        ],
        techStack: ['WPF', 'json', 'c++', 'mariadb', 'python', 'ortools', 'openai'],
        gallery: galleryImages.map(img => `/projects/harugori-gallery/${img}`)
    },
    {
        slug: 'yongbok',
        title: '용사 용복이의 모험',
        summary: '터미널에서 동작하는 간단한 게임',
        mainDiagram: { title: '개발계획서', src: '/projects/yongbok-plan.png' },
        description: 'C언어와 구조체를 활용하여 만든 간단한 터미널 기반의 텍스트 RPG 게임입니다. 사용자는 용사 용복이가 되어 몬스터를 사냥하고 레벨업하며 모험을 즐길 수 있습니다.',
        keyFeatures: [
            { title: '캐릭터 이동', description: '상하좌우 키 입력을 통해 맵 안에서 캐릭터를 자유롭게 이동시킬 수 있습니다.' },
            { title: '전투 시스템', description: '몬스터와 마주치면 간단한 턴제 전투가 진행됩니다.' },
            { title: '레벨업', description: '몬스터를 사냥하여 경험치를 얻고 캐릭터의 레벨을 올릴 수 있습니다.' }
        ],
        techStack: ['C', '구조체', '도트애니메이션'],
        gallery: []
    },
    {
        slug: 'jijache',
        title: '지자체 행사관리 프로그램',
        summary: '지자체의 각종 행사관리를 담당부서, 공무원분들이 관리하실수 있는 프로그램',
        mainDiagram: null, // No image provided yet
        description: '지역 축제, 공공 행사 등 지자체에서 주관하는 다양한 행사를 효율적으로 관리하기 위한 통합 시스템입니다. 담당 공무원들이 행사의 기획부터 예산, 참여 인원, 일정 등을 체계적으로 등록하고 추적할 수 있도록 돕습니다.',
        keyFeatures: [
            { title: '행사 등록 및 관리', description: '행사의 기본 정보, 일정, 장소, 예산 등을 등록하고 수정할 수 있습니다.' },
            { title: '참가자 관리', description: '행사별 참가 신청을 받고 참가자 명단을 관리합니다.' },
            { title: '예산 및 결산', description: '행사에 배정된 예산을 관리하고 집행 내역을 기록하여 결산을 돕습니다.' },
            { title: '통계 및 보고서', description: '행사 데이터를 기반으로 다양한 통계 자료와 보고서를 생성합니다.' }
        ],
        techStack: ["C++", "QTFramework", "MariaDB", "json"],
        gallery: []
    },
    {
        slug: 'cucoupang',
        title: '쿠쿠팡팡이츠',
        summary: '쿠팡이츠를 클론한 음식 배달 플랫폼',
        mainDiagram: { title: '시스템 아키텍처', src: '/projects/cucoupang-architecture.png' },
        description: 'C++ 기반의 음식 배달 플랫폼으로, 사용자는 음식을 주문하고 가게는 주문을 받아 처리할 수 있습니다. 멀티스레딩을 활용하여 여러 클라이언트의 동시 요청을 처리합니다.',
        keyFeatures: [
            { title: '사용자/가게 분리', description: '사용자 클라이언트와 가게 클라이언트를 분리하여 각각의 기능에 맞는 UI와 로직을 제공합니다.' },
            { title: '실시간 주문 처리', description: 'TCP/IP 소켓 통신과 JSON을 이용하여 주문 정보를 실시간으로 주고받습니다.' },
            { title: '동시성 제어', description: '여러 사용자와 가게의 동시 접근 및 주문을 처리하기 위해 스레드와 뮤텍스를 사용합니다.' }
        ],
        techStack: ["C++", "Threading", "json", "MariaDB"],
        gallery: ['/projects/cucoupang-plan.png', '/projects/cucoupang-erd.png']
    },
    {
        slug: 'clang-chat',
        title: 'clang chat program',
        summary: 'C언어를 활용한 터미널 채팅 프로그램',
        mainDiagram: { title: '개발계획서', src: '/projects/clang-chat-plan.png' },
        description: 'C언어와 TCP/IP 소켓 프로그래밍을 이용해 만든 기본적인 클라이언트-서버 구조의 터미널 채팅 프로그램입니다. 한 명의 서버가 여러 클라이언트의 메시지를 받아 모든 클라이언트에게 전달하는 방식으로 동작합니다.',
        keyFeatures: [
            { title: '클라이언트-서버 모델', description: '서버는 중앙에서 모든 메시지를 관리하고, 클라이언트는 서버에 접속하여 메시지를 주고받습니다.' },
            { title: '멀티 클라이언트 지원', description: '여러 명의 사용자가 동시에 채팅에 참여할 수 있습니다.' },
            { title: '간단한 인터페이스', description: '터미널 환경에서 동작하여 별도의 GUI 없이 사용할 수 있습니다.' }
        ],
        techStack: ["C", "tcp/ip"],
        gallery: ['/projects/clang-chat-report.png']
    },
    {
        slug: 'ai-fire',
        title: 'AI 화재 조기 감시 시스템',
        summary: 'CCTV 영상을 AI로 실시간 분석하여 산불 등 화재를 초기에 감지하고 관계 기관에 즉시 알리는 시스템입니다.',
        mainDiagram: { title: '시스템 아키텍처', src: '/projects/fire_diagram.png' },
        description: '산불과 같은 대형 화재는 초기 대응이 가장 중요합니다. 이 시스템은 딥러닝(CNN) 모델을 활용하여 CCTV 영상을 실시간으로 분석하고, 연기나 불꽃과 같은 화재 징후를 자동으로 포착합니다. 화재가 감지되면 즉시 C++로 구현된 서버를 통해 소방서, 경찰서 등 관계 기관에 경보와 함께 현장 화면을 전송하여 신속한 초기 대응을 가능하게 합니다.',
        keyFeatures: [
            { title: 'AI 기반 실시간 탐지', description: '카메라에서 입력되는 영상을 AI 모델이 실시간으로 분석하여 화재를 탐지합니다.' },
            { title: '자동 경보 전파', description: '화재 감지 시, C++ 서버를 통해 소방서 및 경찰서 등 관련 기관에 즉시 알림을 전송합니다.' },
            { title: '시스템 구성', description: 'CCTV, AI 분석 서버(Python/PyTorch), 중앙 관제 서버(C++), 관계 기관 알림 시스템으로 구성됩니다.' }
        ],
        techStack: ["C++", "Python", "PyTorch", "MariaDB", "TCP/IP"],
        gallery: ['/projects/화재감시.png', '/projects/erd.png']
    }
];

/** @param {Parameters<import('./$types').PageLoad>[0]} event */
export function load({ params }) {
    const project = projects.find((p) => p.slug === params.slug);

    if (!project) {
        throw error(404, 'Project not found');
    }

    return project;
}