export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="text-center space-y-6 sm:space-y-8">
          <div className="space-y-3 sm:space-y-4">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
              안녕하세요,
              <br />
              <span className="bg-gradient-to-r from-accent to-accent-hover bg-clip-text text-transparent">
                프론트엔드 개발자
              </span>
              <br />
              홍길동입니다.
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              사용자 경험을 최우선으로 생각하며, 세련되고 성능 좋은 웹 애플리케이션을 만듭니다.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4 sm:pt-6">
            <a
              href="#projects"
              className="w-full sm:w-auto px-8 py-4 bg-accent hover:bg-accent-hover text-white rounded-lg font-semibold text-base sm:text-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
            >
              프로젝트 보기
            </a>
            <a
              href="/assets/resume.pdf"
              download
              className="w-full sm:w-auto px-8 py-4 bg-transparent border-2 border-foreground hover:bg-foreground hover:text-background text-foreground rounded-lg font-semibold text-base sm:text-lg transition-all duration-300"
            >
              이력서 다운로드
            </a>
          </div>

          <div className="pt-12 sm:pt-16">
            <a
              href="#about"
              className="inline-flex flex-col items-center gap-2 text-muted-foreground hover:text-accent transition-colors group"
              aria-label="아래로 스크롤"
            >
              <span className="text-sm font-medium">더 알아보기</span>
              <svg
                className="w-6 h-6 animate-bounce"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}



