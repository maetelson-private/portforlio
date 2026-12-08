// 새 한 페이지 홈(public/index.html)의 사례 화면(#slug)으로 옮긴 프로젝트
// 키: 저장소 프로젝트 id, 값: 새 홈의 해시
export const MOVED_MAP: Record<string, string> = {
  'hyundai-fod': 'hyundai-fod', 'kidsning-esg-dd': 'kidsning-esg-dd', 'polaris-office': 'polaris-office',
  'persona-pipeline': 'persona-pipeline', 'lotte-mart': 'lotte-mart', logue: 'logue', knewit: 'knewit',
  niedu: 'niedu', 'here-and-now': 'here-and-now', zighang: 'zighang', uniconnect: 'uniconnect',
  medimo: 'medimo', 'unis-website': 'unis-website', beautiflow: 'beautiflow', 'merry-cloth': 'merry-claus',
  musai: 'musai', gosari: 'gosari',
};
export const MOVED = new Set(Object.keys(MOVED_MAP));
