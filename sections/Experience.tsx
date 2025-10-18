import type { Experience } from '@/types';

const experiences: Experience[] = [
  {
    company: 'Tech Company A',
    role: 'Senior Frontend Developer',
    period: '2022.03 - 현재',
    achievements: [
      'React 기반 신규 서비스 프론트엔드 아키텍처 설계 및 개발 주도',
      'Core Web Vitals 지표 개선으로 LCP 40% 단축 (4.2s → 2.5s)',
      'Lighthouse 성능 점수 85점 달성 및 SEO 최적화',
      '팀 내 코드 리뷰 문화 정착 및 개발 가이드 문서화',
      '신입 개발자 온보딩 및 멘토링 (3명)',
    ],
  },
  {
    company: 'Startup B',
    role: 'Frontend Developer',
    period: '2020.06 - 2022.02',
    achievements: [
      'Vue.js에서 React/Next.js로 마이그레이션 프로젝트 수행',
      '재사용 가능한 컴포넌트 라이브러리 구축 (30+ 컴포넌트)',
      '반응형 웹 개발로 모바일 사용자 경험 30% 개선',
      'TypeScript 도입으로 런타임 에러 60% 감소',
    ],
  },
  {
    company: 'Agency C',
    role: 'Junior Frontend Developer',
    period: '2019.03 - 2020.05',
    achievements: [
      '다양한 업종의 웹사이트 개발 (15+ 프로젝트)',
      'HTML/CSS/JavaScript 기반의 반응형 웹 페이지 제작',
      'jQuery에서 모던 JavaScript(ES6+)로 점진적 전환',
      '크로스 브라우저 호환성 이슈 해결 및 최적화',
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="space-y-12 sm:space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
              Experience
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
              지금까지의 경력과 성과
            </p>
          </div>

          <div className="relative">
            {/* Timeline line - hidden on mobile */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2" />

            <div className="space-y-12 md:space-y-16">
              {experiences.map((exp, index) => (
                <div
                  key={index}
                  className={`relative md:grid md:grid-cols-2 md:gap-8 ${
                    index % 2 === 0 ? '' : 'md:grid-flow-dense'
                  }`}
                >
                  {/* Timeline dot - hidden on mobile */}
                  <div className="hidden md:block absolute left-1/2 top-8 w-4 h-4 bg-accent rounded-full border-4 border-background -translate-x-1/2 z-10" />

                  {/* Content */}
                  <div
                    className={`md:col-span-1 ${
                      index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:col-start-2 md:pl-12'
                    }`}
                  >
                    <div className="p-6 sm:p-8 bg-background border border-border rounded-xl hover:border-accent transition-all duration-300 hover:shadow-lg">
                      <div className="space-y-4">
                        <div>
                          <h3 className="text-xl sm:text-2xl font-bold mb-2">
                            {exp.role}
                          </h3>
                          <p className="text-lg font-semibold text-accent mb-1">
                            {exp.company}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {exp.period}
                          </p>
                        </div>

                        <ul className="space-y-2 text-sm sm:text-base text-muted-foreground">
                          {exp.achievements.map((achievement, i) => (
                            <li
                              key={i}
                              className={`flex gap-3 ${
                                index % 2 === 0 ? 'md:flex-row-reverse md:text-right' : ''
                              }`}
                            >
                              <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-accent mt-2" />
                              <span className="leading-relaxed">{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}



