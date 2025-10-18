'use client';

import { useState } from 'react';
import type { Skill } from '@/types';

const skills: Skill[] = [
  // Frontend
  { name: 'React', level: 'Expert', category: 'Frontend' },
  { name: 'Next.js', level: 'Expert', category: 'Frontend' },
  { name: 'TypeScript', level: 'Expert', category: 'Frontend' },
  { name: 'JavaScript', level: 'Expert', category: 'Frontend' },
  { name: 'HTML/CSS', level: 'Expert', category: 'Frontend' },
  { name: 'Tailwind CSS', level: 'Expert', category: 'Frontend' },
  { name: 'Vue.js', level: 'Proficient', category: 'Frontend' },
  { name: 'Redux', level: 'Proficient', category: 'Frontend' },
  
  // Backend
  { name: 'Node.js', level: 'Proficient', category: 'Backend' },
  { name: 'Express', level: 'Proficient', category: 'Backend' },
  { name: 'PostgreSQL', level: 'Proficient', category: 'Backend' },
  { name: 'MongoDB', level: 'Familiar', category: 'Backend' },
  
  // DevOps
  { name: 'Git', level: 'Expert', category: 'DevOps' },
  { name: 'Docker', level: 'Proficient', category: 'DevOps' },
  { name: 'AWS', level: 'Familiar', category: 'DevOps' },
  { name: 'Vercel', level: 'Proficient', category: 'DevOps' },
  
  // Tools
  { name: 'VS Code', level: 'Expert', category: 'Tools' },
  { name: 'Figma', level: 'Proficient', category: 'Tools' },
  { name: 'Postman', level: 'Proficient', category: 'Tools' },
];

const categories = ['All', 'Frontend', 'Backend', 'DevOps', 'Tools'] as const;

const levelColors = {
  Expert: 'bg-accent text-white',
  Proficient: 'bg-accent/70 text-white',
  Familiar: 'bg-accent/40 text-foreground',
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<typeof categories[number]>('All');

  const filteredSkills = activeCategory === 'All' 
    ? skills 
    : skills.filter(skill => skill.category === activeCategory);

  return (
    <section id="skills" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <div className="space-y-12 sm:space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
              Skills
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
              다양한 기술 스택을 활용합니다
            </p>
          </div>

          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-medium text-sm sm:text-base transition-all duration-200 ${
                  activeCategory === category
                    ? 'bg-accent text-white shadow-lg'
                    : 'bg-muted text-muted-foreground hover:bg-border hover:text-foreground'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredSkills.map((skill, index) => (
              <div
                key={`${skill.name}-${index}`}
                className="p-6 bg-muted/50 border border-border rounded-xl hover:border-accent transition-all duration-300 hover:shadow-lg group"
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold group-hover:text-accent transition-colors">
                    {skill.name}
                  </h3>
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium ${levelColors[skill.level]}`}
                  >
                    {skill.level}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  {skill.category}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-8 text-center">
            <p className="text-sm text-muted-foreground">
              <span className="font-medium">Expert:</span> 실무에서 자신있게 사용 가능 |{' '}
              <span className="font-medium">Proficient:</span> 프로젝트 경험 有 |{' '}
              <span className="font-medium">Familiar:</span> 기본 이해 및 학습 중
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}



