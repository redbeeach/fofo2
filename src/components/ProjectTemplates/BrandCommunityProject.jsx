"use client";

import { useEffect, useRef } from "react";
import Footer from "@/components/Footer/Footer";
import Copy from "@/components/Copy/Copy";


const metaItems = [
  { label: "Year / Timeline", value: "2025 - 2026" },
  { label: "Role & Scope", value: "Development · Publishing (100%)" },
  { label: "Target CMS", value: "Gnuboard 5 (PHP)" },
  { label: "Used Tools", tools: true },
];

const briefs = [
  {
    title: "Overview",
    subtitle: "의료 콘텐츠의 접근성과 운영 효율성을 함께 설계합니다.",
    paragraphs: [
      "힐링백반증은 백반증에 대한 전문적인 의학 정보를 제공하고, 환자들이 정보를 공유하며 소통할 수 있도록 구축한 의료 전문 커뮤니티입니다.",
      "일반적인 게시판 형태에서 벗어나 의료 콘텐츠의 전문성과 가독성을 강조하면서도, 내부 운영자가 지속적으로 콘텐츠를 관리할 수 있는 환경을 목표로 했습니다.",
      "그누보드5를 기반으로 PHP·MySQL을 활용한 맞춤형 기능을 개발하고, 콘텐츠 검색부터 의료진 프로필 연동, 치료병원 찾기까지 사용자 중심의 플랫폼으로 확장했습니다.",
    ],
  },
  {
    title: "Challenge",
    subtitle: "CMS의 관리 편의성과 전문 콘텐츠 구조를 동시에 유지해야 했습니다.",
    paragraphs: [
      "일반적인 게시판의 구조를 벗어나면서도 CMS의 관리 편의성을 유지하는 것이 가장 큰 과제였습니다.",
      "클라이언트는 전문 매거진처럼 구성된 콘텐츠 페이지를 원했지만, 동시에 내부 마케팅팀이 게시글과 의료진 정보를 직접 등록하고 수정할 수 있어야 했습니다.",
      "하나의 게시글에 여러 의료진이 참여하는 공동 작성 구조와 본문 색인, 관련 콘텐츠 연결, SEO 최적화 등 기존 게시판에서 제공하지 않는 기능도 필요했습니다.",
      "프로젝트 진행 중에는 약 700개 병원 데이터를 활용한 치료병원 찾기 기능이 추가되면서, 사용자 위치와 치료 장비 보유 여부에 따라 검색 결과를 제공하고 복잡한 필터 및 정렬 조건을 처리해야 하는 개발 과제가 발생했습니다.",
    ],
  },
  {
    title: "Our Approach",
    subtitle: "요구사항을 구조로 바꾸고, 기능을 실제 운영 환경에 맞게 구현했습니다.",
    paragraphs: [
      "그누보드5의 기존 구조를 확장하고, PHP·MySQL과 JavaScript를 활용해 콘텐츠 관리 및 검색 기능을 맞춤형으로 개발했습니다.",
      "게시글과 의료진 정보를 연결하는 데이터 처리 로직을 구현해 여러 의료진의 프로필이 하나의 콘텐츠에 표시되도록 구성했습니다. 또한 에디터에 제목 태그 설정과 글자 수 확인 기능을 추가하고, 본문 제목을 기반으로 자동 생성되는 색인(TOC), 태그 및 검색 기능을 개발해 콘텐츠 탐색 경험을 개선했습니다.",
      "SEO를 고려해 게시글별 메타데이터와 오픈그래프 이미지를 동적으로 처리하고, 운영자가 별도의 코드 수정 없이 콘텐츠를 관리할 수 있도록 관리자 기능을 확장했습니다.",
      "추가 요구사항이었던 치료병원 찾기는 카카오맵 API와 병원 DB를 연동해 구현했습니다. 현재 위치를 기준으로 병원을 탐색하고, 치료 장비별 필터와 검색 조건에 따른 정렬 로직을 적용했습니다. 지도 마커와 병원 리스트를 양방향으로 연결하고, 관리자 페이지에서도 병원 데이터를 직접 수정할 수 있도록 개선했습니다.",
    ],
  },
];

const developmentSolutions = [
  {
    id: "01 / CMS CUSTOMIZATION",
    title: "CONTENT & PROFILE INTEGRATION",
    highlight: "게시판을 넘어선 의료 전문 콘텐츠 시스템",
    description:
      "그누보드5의 게시판 구조를 확장해 의료진 프로필과 게시글을 연결하는 맞춤형 CMS를 개발했습니다.\n 하나의 게시글에 여러 의료진을 등록할 수 있도록 데이터 처리 로직을 구현하고, 운영자가 콘텐츠를 직접 관리할 수 있는 환경을 구축했습니다.",
  },
  {
    id: "02 / CONTENT EDITOR & SEO",
    title: "STRUCTURED CONTENT & SEO",
    highlight: "에디터 커스터마이징부터 시맨틱 마크업 및 콘텐츠 탐색 자동화까지",
    description:
      "기존 그누보드 SmartEditor2를 커스터마이징하여 별도의 HTML 지식 없이도 구조화된 콘텐츠를 작성할 수 있는 환경을 구축했습니다.\n 본문·대제목·중간제목 퀵버튼을 개발해 클릭 한 번으로 사전에 정의된 스타일과 P·H2·H3 태그가 적용되도록 구현했으며, \n50,000자 기준의 실시간 글자 수 카운팅 기능을 추가했습니다.\n 또한 태그 분류, 추천 게시글 연동, 게시글별 메타데이터 및 OG 이미지 설정 기능을 통해 콘텐츠 작성부터 발행, 검색 최적화까지 \n운영자가 직접 관리할 수 있도록 확장했습니다.",

  },
  {
    id: "03 / MEMBERSHIP & SUBSCRIPTION",
    title: "SEAMLESS AUTHENTICATION & SUBSCRIPTION",
    highlight: "간편한 회원가입부터 지속적인 콘텐츠 구독까지",
    description:
      "그누보드 기본 이메일 로그인과 네이버·구글 소셜 로그인을 연동하고, 기존 소셜 회원가입 과정에서 발생하는\n 이메일 및 닉네임 재입력 절차를 제거했습니다. \n소셜 인증 및 약관 동의만으로 회원 정보가 DB에 자동 저장되도록 가입 로직을 개선했으며, \n구독 신청 및 수신 동의 관리 기능을 구축해 지속적인 콘텐츠 구독이 가능한 환경을 구현했습니다.",

  },
  {
    id: "04 / MAP API INTEGRATION",
    title: "LOCATION-BASED HOSPITAL FINDER",
    highlight: "위치와 치료 조건을 결합한 병원 검색",
    description:
      "카카오맵 API와 병원 DB를 연동해 위치 기반 치료병원 검색 시스템을 개발했습니다. \n 엑시머·팔라스·자외선 치료기 및 수술 가능 여부에 따른 필터링과 정렬 로직을 구현하고, 지도 마커와 병원 리스트를 연동해 탐색 편의성을 높였습니다. \n\n 병원명, 주소, 치료 장비, 연락처 등 다양한 데이터를 내부에서 직접 관리할 수 있도록 관리자 기능을 개발했습니다. \n필터별 데이터 조회와 수정 기능을 제공해 운영자가 개발자 도움 없이 병원 정보를 유지보수할 수 있는 환경을 구축했습니다.",
  },
];

const workflow = [
  {
    eyebrow: "01 / Interpretation",
    title: "Requirement Analysis",
    description:
      "클라이언트의 요구를 단순한 게시판 운영이 아니라, 의료 전문 콘텐츠와 커뮤니티 참여를 함께 지원하는 구조로 해석했습니다.",
    note: "REQUIREMENT: Content + trust + operations",
  },
  {
    eyebrow: "02 / CMS Structure",
    title: "Content & Profile Integration",
    description:
      "게시글, 의료진, 관련 콘텐츠를 연결하는 데이터 구조를 설계해 전문 매거진형 콘텐츠와 운영 편의성을 동시에 확보했습니다.",
    note: "CMS: Readability + admin usability",
  },
  {
    eyebrow: "03 / Search & Discovery",
    title: "Search, Indexing & SEO",
    description:
      "본문 색인, 태그, 제목 태그, 메타데이터 자동화 및 검색 로직을 구현해 사용자 탐색성과 콘텐츠 관리 효율성을 개선했습니다.",
    note: "SYSTEM: TOC / tags / metadata / search",
  },
  {
    eyebrow: "04 / Map Integration",
    title: "Location-Based Hospital Discovery",
    description:
      "카카오맵 API와 병원 DB를 연동해 위치 기반 검색, 필터, 정렬, 마커 연결까지 구현해 실사용성 높은 의료 정보 탐색을 제공했습니다.",
    note: "TECH: Kakao Maps API + PHP + MySQL",
  },
];

function VscodeIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path d="M17.2 3.2 8.4 11l-4-3.1-1.6.8v6.6l1.6.8 4-3.1 8.8 7.8 4-1.6V4.8l-4-1.6Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M17.2 8.1v7.8L11.3 12l5.9-3.9Z" fill="currentColor" opacity="0.22" />
    </svg>
  );
}

function FigmaIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path d="M7.8 3.5h4.1a3 3 0 0 1 3 3v1.2a3 3 0 0 1-3 3H7.8a3 3 0 0 1-3-3V6.5a3 3 0 0 1 3-3Z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M7.8 10.7h4.1a3 3 0 0 1 3 3v1.2a3 3 0 0 1-3 3H7.8a3 3 0 0 1-3-3v-1.2a3 3 0 0 1 3-3Z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M7.8 17.9h4.1a3 3 0 0 1 3 3v.2a3 3 0 0 1-3 3H7.8a3 3 0 0 1-3-3v-.2a3 3 0 0 1 3-3Z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M14.7 6.5h2.2a2.6 2.6 0 1 1 0 5.2h-2.2V6.5Zm0 7.3h2.5a2.6 2.6 0 1 1 0 5.2h-2.5v-5.2Z" fill="currentColor" opacity="0.25" />
    </svg>
  );
}

function MapPinIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path d="M12 21s6.5-5.9 6.5-11.2A6.5 6.5 0 0 0 5.5 9.8C5.5 15.1 12 21 12 21Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <circle cx="12" cy="9.8" r="2.2" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

function SystemIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <rect x="4" y="5" width="16" height="14" rx="3" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8.5 9.5h7M8.5 12h7M8.5 14.5h4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function SectionHeading({ index, label, title, description }) {
  return (
    <div className="ax-case-sticky-col">
      <div className="ax-case-sticky">
        <Copy animateOnScroll={true}>
          <span>
            ({index}) {label}
          </span>
          <h2>{title}</h2>
          {description && <p>{description}</p>}
        </Copy>
      </div>
    </div>
  );
}


const SolutionImage = ({ src, alt, title, fullWidth, loading = "lazy" }) => (
  <figure className={`brand-community-solution-figure${fullWidth ? " primary" : ""}`}>
    <div className={`brand-community-solution-visual-frame${fullWidth ? " primary" : ""}`}>
      <img src={src} alt={alt} loading={loading} />
    </div>
    {title && <figcaption>{title}</figcaption>}
  </figure>
);

const SolutionSection = ({ item, children }) => (
  <article className="brand-community-solution-item">
    <div className="brand-community-solution-copy">
      <Copy animateOnScroll={true}>
        <span className="brand-community-solution-kicker">{item.id}</span>
        <h3>{item.title}</h3>
        <strong>{item.highlight}</strong>
        <p className="brand-community-solution-description">
          {item.description.split("\n").map((line, index) => (
            <span key={`${item.id}-description-line-${index}`}>
              {line}
              {index < item.description.split("\n").length - 1 && <br />}
            </span>
          ))}
        </p>

      </Copy>
    </div>
    <div className="brand-community-solution-visual">
      <div className="brand-community-solution-visual-gallery">
        {children}
      </div>
    </div>
  </article>
);

export default function BrandCommunityProject({ project, nextProject, totalProjects }) {
  return (
    <div className="project-page ax-case-page brand-community-page">
      <main>
        <section className="ax-case-hero ax-case-container">
          <div className="ax-case-title-block">
            <Copy animateOnScroll={false} delay={0.4}>
              <p>
                <span></span>
                GB5 & Community Experience
              </p>
              <h1>
                Healing
                <br />
                <span>Community</span>
              </h1>
            </Copy>
            <div className="ax-case-hero-actions">
              <a href={project.liveUrl} target="_blank" rel="noreferrer">
                Live Service ↗
              </a>
            </div>
          </div>

          <div className="ax-case-meta-grid br-grid">
            {metaItems.map((item) => (
              <div key={item.label}>
                <span>{item.label}</span>
                {item.tools ? (
                  <div className="ax-case-tool-list">
                    <div className="ax-case-tool">
                      <VscodeIcon aria-hidden="true" />
                      <Copy animateOnScroll={true}>
                        <p>Visual Studio</p>
                      </Copy>
                    </div>
                    <div className="ax-case-tool">
                      <FigmaIcon aria-hidden="true" />
                      <Copy animateOnScroll={true}>
                        <p>Figma</p>
                      </Copy>
                    </div>
                    <div className="ax-case-tool">
                      <MapPinIcon aria-hidden="true" />
                      <Copy animateOnScroll={true}>
                        <p>KakaoMap API</p>
                      </Copy>
                    </div>
                  </div>
                ) : (
                  <Copy animateOnScroll={true}>
                    <p>{item.value}</p>
                  </Copy>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="ax-case-statement ax-case-container">
          <div className="ax-case-statement-title">
            <i></i>
            <Copy animateOnScroll={true}>
              <h2>
                전문 의료 콘텐츠의 접근성과 운영 효율성을 함께 고려하여, 
                <br />
                콘텐츠 관리부터 위치 기반 치료병원 검색까지 구현한 의료 전문 커뮤니티 프로젝트입니다.
              </h2>
            </Copy>
          </div>

          <div className="ax-case-brief-grid">
            {briefs.map((brief) => (
              <article key={brief.title}>
                <Copy animateOnScroll={true}>
                  <h3>{brief.title}</h3>
                  <h4>{brief.subtitle}</h4>
                  {brief.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </Copy>
              </article>
            ))}
          </div>
        </section>


        <section className="brand-community-case-section brand-community-case-container">
          <div className="brand-community-solution-layout">
            <SolutionSection item={developmentSolutions[0]}>
              <SolutionImage
                src="/project/brand-community_img01.webp"
                alt={`${developmentSolutions[0].title} preview 1`}
                fullWidth
                loading="eager"
              />
              <SolutionImage
                src="/project/brand-community_img02.webp"
                alt={`${developmentSolutions[0].title} preview 2`}
              />
              <SolutionImage
                src="/project/brand-community_img03.webp"
                alt={`${developmentSolutions[0].title} preview 3`}
              />
              <SolutionImage
                src="/project/brand-community_img04.webp"
                alt={`${developmentSolutions[0].title} preview 4`}
              />
            </SolutionSection>


            {/*22*/}
            <SolutionSection item={developmentSolutions[1]}>
              <SolutionImage
                src="/project/brand-community_img06_1.webp"
                alt={`${developmentSolutions[1].title} preview 1`}
                title="관리자페이지 화면"
                fullWidth
              />
              <SolutionImage
                src="/project/brand-community_img06_2.webp"
                alt={`${developmentSolutions[1].title} preview 2`}
                title="SEO 화면"
                fullWidth
              />
            </SolutionSection>

            <SolutionSection item={developmentSolutions[2]}>
              <SolutionImage
                src="/project/brand-community_img08.webp"
                alt={`${developmentSolutions[2].title} preview 1`}
                title="SNS 로그인 화면"
              />
              <SolutionImage
                src="/project/brand-community_img08_1.webp"
                alt={`${developmentSolutions[2].title} preview 2`}
              />
            </SolutionSection>

            <SolutionSection item={developmentSolutions[3]}>
              <SolutionImage
                src="/project/brand-community_img09.webp"
                alt={`${developmentSolutions[3].title} preview 1`}
                fullWidth
              />
              <SolutionImage
                src="/project/brand-community_img09_1.webp"
                alt={`${developmentSolutions[3].title} preview 2`}
                fullWidth
                title="지도 관리자페이지 화면"
              />
            </SolutionSection>

          </div>
        </section>

        {nextProject && (
          <a className="next-project" href={nextProject.route}>
            <Copy animateOnScroll={true}>
              <p style={{ marginBottom: "1rem" }}>
                {nextProject.index} - {totalProjects}
              </p>
              <h2>Next</h2>
            </Copy>

            <div className="next-project-img">
              <div className="next-project-img-wrapper">
                <img src={nextProject.bannerImage} alt={nextProject.name} />
              </div>
            </div>

            <Copy animateOnScroll={true}>
              <h3>{nextProject.name}</h3>
            </Copy>
          </a>
        )}
      </main>

      <Footer />
    </div>
  );
}
