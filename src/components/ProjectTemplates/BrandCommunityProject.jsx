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



const developmentSolutions = [
  {
    id: "01",
    title: "CUSTOM CMS ARCHITECTURE",
    highlight: "전문 의료 콘텐츠에 최적화된 맞춤형 CMS",
    description:
      "그누보드5의 기존 게시판 구조를 확장하여 게시글과 의료진 프로필을 연결하는 맞춤형 CMS를 개발했습니다. \n하나의 게시글에 저자, 공동 저자, 의학 검토자를 등록할 수 있도록 데이터 처리 로직을 구현하고, \n 의료진별 참여 콘텐츠가 프로필 페이지에 연동되도록 구성했습니다.\n 내부 운영자가 개발자의 개입 없이 게시글과 의료진 정보를 직접 등록·수정할 수 있도록 관리자 기능을 확장했습니다.",

  },
  {
    id: "02",
    title: "STRUCTURED CONTENT & SEO",
    highlight: "에디터 커스터마이징부터 시맨틱 마크업 및 콘텐츠 탐색 자동화까지",
    description:
      "기존 SmartEditor2를 커스터마이징하여 본문·대제목·중간제목 퀵버튼을 개발했습니다.\n 클릭 한 번으로 사전에 정의된 스타일과 P·H2·H3 태그가 적용되도록 구현하고, 실시간 글자 수 카운팅 기능을 추가했습니다.\n\nH2 태그를 기반으로 상세페이지의 색인(TOC)이 자동 생성되며, 색인 클릭 시 해당 본문으로 이동하는 스크롤 인터랙션을 구현했습니다.\n\n또한 태그 분류, 추천 게시글 연동, 게시글별 메타데이터 및 OG 이미지 설정 기능을 통해 운영자가 콘텐츠 작성부터 검색 최적화까지 \n직접 관리할 수 있도록 확장했습니다.",

  },
  {
    id: "03",
    title: "MEMBERSHIP & SUBSCRIPTION",
    highlight: "간편한 회원가입부터 지속적인 콘텐츠 구독까지",
    description:
      "그누보드 기본 이메일 로그인과 네이버·구글 소셜 로그인을 연동하고, 기존 소셜 회원가입 과정에서 발생하는\n 이메일 및 닉네임 재입력 절차를 제거했습니다. \n소셜 인증 및 약관 동의만으로 회원 정보가 DB에 자동 저장되도록 가입 로직을 개선했으며, \n구독 신청 및 수신 동의 관리 기능을 구축해 지속적인 콘텐츠 구독이 가능한 환경을 구현했습니다.",

  },
  {
    id: "04",
    title: "LOCATION-BASED HOSPITAL DISCOVERY",
    highlight: "약 700개의 병원 데이터를 활용한 위치 기반 검색 시스템",
    description:
      "프로젝트 진행 중 추가된 치료병원 찾기 요구사항에 대응하여 카카오맵 API와 병원 DB를 연동한 맞춤형 검색 시스템을 개발했습니다.\n\n사용자의 현재 위치를 기반으로 거리순 정렬을 구현하고, 병원명·지역명 검색 및 치료 장비별 필터를 적용했습니다. \n지도 확대·축소에 따른 마커 클러스터링과 지도 마커·병원 리스트 간 양방향 인터랙션을 구현했습니다.\n\n관리자 페이지에서도 병원 정보와 치료 장비 데이터를 직접 등록하고 수정할 수 있도록 구축하여 검색 기능뿐만 아니라 \n지속적인 데이터 관리 환경까지 고려했습니다.",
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
            
            <Copy animateOnScroll={true}>
              <h2>
                전문 의료 콘텐츠와 커뮤니티를 하나의 플랫폼으로.
                <br />
                기존 CMS의 한계를 넘어 사용자 경험과 운영 효율성을 함께 설계한 프로젝트입니다.
              </h2>
            </Copy>
          </div>

          <div className="ax-case-brief-grid">

              <article>
                  <h3>PROJECT OVERVIEW</h3>
                  <p>클라이언트의 요구사항을 실제 운영 가능한 플랫폼으로 구현하고,<br />
                    전문 의료 콘텐츠의 신뢰성과 가독성, 내부 운영자의 관리 편의성을 함께 고려한 커뮤니티 프로젝트입니다.<br /> 그누보드5의 기본 구조를 확장하고 클라이언트 요구에 맞게 맞춤형 CMS, 콘텐츠 검색 최적화, 소셜 로그인 및 구독, 위치 기반 치료병원 검색 시스템을 구현했습니다.</p>

              </article>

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
          <div className="next-project">
            <Copy animateOnScroll={true}>
              <p style={{ marginBottom: "1rem" }}>
                {nextProject.index} - {totalProjects}
              </p>
              <h2>Next</h2>
            </Copy>

            <a className="next-project-img" href={nextProject.route}>
              <div className="next-project-img-wrapper">
                <img src={nextProject.bannerImage} alt={nextProject.name} />
              </div>
            </a>

            <Copy animateOnScroll={true}>
              <h3>{nextProject.name}</h3>
            </Copy>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
