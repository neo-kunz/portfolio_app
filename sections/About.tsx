export default function About() {
  const strengths = [
    '모던 웹 기술 스택에 대한 깊은 이해',
    '사용자 중심의 인터페이스 설계',
    '성능 최적화 및 접근성 고려',
    '협업과 커뮤니케이션 능력',
    '지속적인 학습과 성장 마인드',
  ];

  return (
    <section id="about" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="space-y-12 sm:space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
              About Me
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
              저에 대해 소개합니다
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            <div className="space-y-6">
              <h3 className="text-2xl sm:text-3xl font-bold">안녕하세요! 👋</h3>
              <div className="space-y-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
                <p>
                  저는 5년 이상의 경력을 가진 프론트엔드 개발자입니다. 
                  사용자가 사랑하는 제품을 만드는 것을 목표로 하며, 
                  최신 기술 트렌드를 적극적으로 학습하고 적용합니다.
                </p>
                <p>
                  React, Next.js, TypeScript를 주력으로 사용하며, 
                  성능 최적화와 접근성, 사용자 경험에 특히 관심이 많습니다.
                  팀과의 협업을 중요하게 생각하며, 코드 리뷰와 지식 공유를 즐깁니다.
                </p>
                <p>
                  단순히 기능을 구현하는 것을 넘어, 사용자와 비즈니스 가치를 모두 
                  고려한 최적의 솔루션을 제공하기 위해 노력합니다.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl sm:text-3xl font-bold">핵심 강점</h3>
              <ul className="space-y-4">
                {strengths.map((strength, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-accent/10 text-accent flex items-center justify-center text-sm font-bold mt-1">
                      {index + 1}
                    </span>
                    <span className="text-base sm:text-lg leading-relaxed">
                      {strength}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-border">
            <div className="flex flex-wrap gap-3 justify-center">
              {['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Git'].map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 bg-background border border-border rounded-lg text-sm font-medium hover:border-accent hover:text-accent transition-colors"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}



