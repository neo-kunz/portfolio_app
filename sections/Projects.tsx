'use client';

import { useState } from 'react';
import type { Project } from '@/types';

const projects: Project[] = [
  {
    id: '1',
    title: 'E-Commerce Platform',
    description: '대규모 이커머스 플랫폼의 프론트엔드 개발',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Redux'],
    role: 'Lead Frontend Developer',
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    problem: '레거시 시스템의 느린 로딩 속도와 낮은 전환율',
    solution: 'Next.js SSR/SSG 도입, 이미지 최적화, 코드 스플리팅 적용',
    outcome: 'LCP 60% 개선, 전환율 25% 증가, 이탈률 30% 감소',
    contribution: '프론트엔드 아키텍처 설계 및 핵심 기능 개발 (70%)',
  },
  {
    id: '2',
    title: 'Project Management Tool',
    description: '협업을 위한 프로젝트 관리 도구',
    tags: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
    role: 'Full-stack Developer',
    githubUrl: 'https://github.com',
    problem: '기존 도구의 복잡한 UI와 낮은 사용성',
    solution: '직관적인 드래그 앤 드롭 인터페이스, 실시간 협업 기능 구현',
    outcome: '사용자 만족도 4.8/5.0, 일일 활성 사용자 500% 증가',
    contribution: 'UI/UX 설계부터 백엔드 API 개발까지 전체 개발 담당 (90%)',
  },
  {
    id: '3',
    title: 'Design System',
    description: '재사용 가능한 컴포넌트 라이브러리',
    tags: ['React', 'TypeScript', 'Storybook', 'Tailwind CSS'],
    role: 'Frontend Developer',
    githubUrl: 'https://github.com',
    problem: '일관성 없는 UI와 중복 코드 증가',
    solution: '40+ 컴포넌트 라이브러리 구축, Storybook 문서화',
    outcome: '개발 속도 40% 향상, UI 일관성 확보, 코드 재사용률 70%',
    contribution: '컴포넌트 설계 및 개발, 문서화 (80%)',
  },
  {
    id: '4',
    title: 'Portfolio Website',
    description: '개인 포트폴리오 웹사이트',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    role: 'Solo Developer',
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    problem: '효과적인 포트폴리오 표현 방법 필요',
    solution: '1페이지 스크롤형 레이아웃, 성능 최적화, 접근성 강화',
    outcome: 'Lighthouse 점수 95+, 완벽한 접근성, SEO 최적화',
    contribution: '기획부터 디자인, 개발, 배포까지 전체 프로세스 (100%)',
  },
  {
    id: '5',
    title: 'Real-time Chat Application',
    description: '실시간 채팅 애플리케이션',
    tags: ['React', 'Socket.io', 'Node.js', 'MongoDB'],
    role: 'Frontend Developer',
    githubUrl: 'https://github.com',
    problem: '안정적인 실시간 통신 구현 필요',
    solution: 'WebSocket 기반 실시간 통신, 메시지 큐잉, 오프라인 지원',
    outcome: '동시 접속자 1만명 처리, 메시지 전송 성공률 99.9%',
    contribution: '프론트엔드 전체 개발 및 WebSocket 통신 구현 (85%)',
  },
  {
    id: '6',
    title: 'Admin Dashboard',
    description: '데이터 시각화 대시보드',
    tags: ['Vue.js', 'TypeScript', 'Chart.js', 'Express'],
    role: 'Frontend Developer',
    problem: '복잡한 데이터의 효과적인 시각화',
    solution: '커스텀 차트 컴포넌트, 실시간 데이터 업데이트, 필터링 기능',
    outcome: '의사결정 시간 50% 단축, 데이터 접근성 개선',
    contribution: '대시보드 프론트엔드 개발 (75%)',
  },
];

const allTags = Array.from(new Set(projects.flatMap(p => p.tags)));

export default function Projects() {
  const [selectedTag, setSelectedTag] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects =
    selectedTag === 'All'
      ? projects
      : projects.filter(project => project.tags.includes(selectedTag));

  return (
    <section id="projects" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <div className="space-y-12 sm:space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
              Projects
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
              참여했던 주요 프로젝트들
            </p>
          </div>

          <div className="flex flex-wrap gap-2 justify-center">
            <button
              onClick={() => setSelectedTag('All')}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${
                selectedTag === 'All'
                  ? 'bg-accent text-white'
                  : 'bg-muted text-muted-foreground hover:bg-border hover:text-foreground'
              }`}
            >
              All
            </button>
            {allTags.map(tag => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${
                  selectedTag === tag
                    ? 'bg-accent text-white'
                    : 'bg-muted text-muted-foreground hover:bg-border hover:text-foreground'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProjects.map(project => (
              <div
                key={project.id}
                className="group p-6 bg-muted/50 border border-border rounded-xl hover:border-accent transition-all duration-300 hover:shadow-lg cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-bold mb-2 group-hover:text-accent transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground text-sm sm:text-base">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-accent/10 text-accent text-xs rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 pt-2 text-sm">
                    <span className="text-muted-foreground">{project.role}</span>
                    <span className="text-accent font-medium">자세히 보기 →</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Project Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-background border border-border rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
            onClick={e => e.stopPropagation()}
          >
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-2xl sm:text-3xl font-bold mb-2">
                    {selectedProject.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {selectedProject.description}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="flex-shrink-0 ml-4 p-2 hover:bg-muted rounded-lg transition-colors"
                  aria-label="닫기"
                >
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M6 18L18 6M6 6l12 12"></path>
                  </svg>
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {selectedProject.tags.map(tag => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-accent/10 text-accent text-sm rounded-lg"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="text-lg font-semibold mb-2">문제 정의</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    {selectedProject.problem}
                  </p>
                </div>

                <div>
                  <h4 className="text-lg font-semibold mb-2">해결 방안</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    {selectedProject.solution}
                  </p>
                </div>

                <div>
                  <h4 className="text-lg font-semibold mb-2">성과</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    {selectedProject.outcome}
                  </p>
                </div>

                <div>
                  <h4 className="text-lg font-semibold mb-2">기여도 및 역할</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    {selectedProject.contribution}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-4 border-t border-border">
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-foreground text-background rounded-lg font-medium hover:bg-foreground/90 transition-colors"
                  >
                    GitHub
                  </a>
                )}
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-accent text-white rounded-lg font-medium hover:bg-accent-hover transition-colors"
                  >
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}



