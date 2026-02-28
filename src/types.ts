export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
  tags: string[];
  year: string;
  // Detailed fields
  concept?: string;
  stills?: string[];
  duration?: string;
  role?: string;
  client?: string;
  // Script & Storyboard specific fields
  script?: string;
  scriptStatement?: string;
  storyboard?: string;
  storyboardStatement?: string;
  // Event Coordination specific fields
  quickCutUrl?: string;
  schedulePdfs?: string[];
  planningStatement?: string;
  // Layout reasoning for Script/Storyboard
  layoutReasoning?: string;
}

export type Category = 'All' | '微电影' | '纪录片' | '剧本' | '分镜脚本' | '活动统筹';
