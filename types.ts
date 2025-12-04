export interface KnowledgeStep {
  id: number;
  title: string;
  description: string;
  icon: 'book' | 'eye' | 'heart' | 'bulb' | 'star';
}

export interface Dream {
  id: string;
  text: string;
  author: string;
  x: number; // Random position for animation
  y: number;
  delay: number;
}
