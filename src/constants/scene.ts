/**
 * The drawing at the top of About: a request moving through the kind of system I build.
 * Positions are given twice, for the wide drawing and for the narrow (phone) one.
 */
import type { L, Text } from '../i18n/types';

export type SceneNodeId = 'people' | 'proxy' | 'api' | 'db' | 'docs' | 'index' | 'llm';

export interface SceneNode {
  id: SceneNodeId;
  label: Text;
  note: L;
}

export const sceneNodes: SceneNode[] = [
  {
    id: 'people',
    label: { en: 'Users', vi: 'Người dùng' },
    note: {
      en: 'The exam platform is being prepared for 10,000 examinees on one 4 vCPU server.',
      vi: 'Nền tảng thi đang được chuẩn bị cho 10.000 thí sinh trên một máy chủ 4 vCPU.',
    },
  },
  {
    id: 'proxy',
    label: 'Rate limit',
    note: {
      en: 'Every examinee has their own request bucket. One shared bucket used to log people out mid-exam.',
      vi: 'Mỗi thí sinh có bộ đếm request riêng. Trước đây mọi người dùng chung một bộ đếm nên bị đăng xuất giữa giờ thi.',
    },
  },
  {
    id: 'api',
    label: 'API',
    note: {
      en: 'Services in Express and FastAPI. The exam platform is covered by 2,500+ automated tests.',
      vi: 'Dịch vụ viết bằng Express và FastAPI. Nền tảng thi có hơn 2.500 test tự động.',
    },
  },
  {
    id: 'db',
    label: 'Database',
    note: {
      en: 'A permission check that took about 350 queries now takes a single load.',
      vi: 'Phép kiểm tra quyền từng tốn khoảng 350 query, giờ chỉ còn một lần đọc.',
    },
  },
  {
    id: 'docs',
    label: { en: 'Documents', vi: 'Tài liệu' },
    note: {
      en: 'SharePoint files sync through webhooks, then a delta pass reconciles what changed.',
      vi: 'File SharePoint đồng bộ qua webhook, sau đó một lượt delta đối soát các thay đổi.',
    },
  },
  {
    id: 'index',
    label: { en: 'Vector search', vi: 'Tìm vector' },
    note: {
      en: 'Permissions are checked when a source is linked, and archived projects are blocked from retrieval.',
      vi: 'Quyền được kiểm tra khi gắn nguồn tài liệu, và dự án đã lưu trữ bị chặn khỏi kết quả truy xuất.',
    },
  },
  {
    id: 'llm',
    label: 'LLM',
    note: {
      en: 'SmartDoc AI runs Qwen2.5 7B on the machine itself, so private documents never leave it.',
      vi: 'SmartDoc AI chạy Qwen2.5 7B ngay trên máy, nên tài liệu riêng tư không rời khỏi máy.',
    },
  },
];

export interface SceneEdge {
  from: SceneNodeId;
  to: SceneNodeId;
  d: string;
  /** Seconds a packet needs for the trip */
  dur: number;
  packets: number;
}

export interface SceneLayout {
  width: number;
  height: number;
  scale: number;
  labelSize: number;
  labelDy: number;
  at: Record<SceneNodeId, [number, number]>;
  edges: SceneEdge[];
  /** Path of the requests the rate limiter turns away */
  rejected: string;
}

export const wideScene: SceneLayout = {
  width: 860,
  height: 264,
  scale: 1,
  labelSize: 13.5,
  labelDy: 52,
  at: { people: [74, 120], proxy: [218, 120], api: [380, 120], db: [556, 52], index: [556, 194], docs: [716, 194], llm: [784, 104] },
  edges: [
    { from: 'people', to: 'proxy', d: 'M112 120 H188', dur: 1.2, packets: 3 },
    { from: 'proxy', to: 'api', d: 'M248 120 H336', dur: 1.3, packets: 2 },
    { from: 'api', to: 'db', d: 'M424 106 C474 106 474 52 524 52', dur: 1.7, packets: 2 },
    { from: 'api', to: 'index', d: 'M424 134 C474 134 474 194 522 194', dur: 1.8, packets: 1 },
    { from: 'docs', to: 'index', d: 'M686 194 H592', dur: 1.9, packets: 1 },
    { from: 'api', to: 'llm', d: 'M424 120 C560 124 650 122 748 108', dur: 2.8, packets: 2 },
  ],
  rejected: 'M112 120 H186 C176 160 160 190 132 214',
};

export const narrowScene: SceneLayout = {
  width: 360,
  height: 238,
  scale: 0.76,
  labelSize: 13.5,
  labelDy: 44,
  at: { people: [46, 50], proxy: [136, 50], api: [228, 50], llm: [318, 50], docs: [110, 172], index: [228, 172], db: [318, 172] },
  edges: [
    { from: 'people', to: 'proxy', d: 'M75 50 H113', dur: 0.9, packets: 2 },
    { from: 'proxy', to: 'api', d: 'M159 50 H194', dur: 0.9, packets: 1 },
    { from: 'api', to: 'llm', d: 'M262 50 H291', dur: 0.8, packets: 1 },
    { from: 'api', to: 'index', d: 'M228 77 V144', dur: 1.4, packets: 1 },
    { from: 'api', to: 'db', d: 'M248 77 C248 122 318 104 318 146', dur: 1.7, packets: 1 },
    { from: 'docs', to: 'index', d: 'M134 172 H200', dur: 1.6, packets: 1 },
  ],
  rejected: 'M75 50 H111 C104 90 84 112 52 126',
};
