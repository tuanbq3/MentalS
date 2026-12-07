export interface MockArticle {
  slug: string;
  title: string;
  category:
    | 'Áp lực học tập'
    | 'Cảm xúc & Bản thân'
    | 'Gia đình & Bạn bè'
    | 'Kỹ năng vượt qua khủng hoảng';
  summary: string;
  readTime: string;
  featured?: boolean;
  accentColor: string;
  content: string[];
}

export const KNOWLEDGE_CATEGORIES = [
  'Tất cả',
  'Áp lực học tập',
  'Cảm xúc & Bản thân',
  'Gia đình & Bạn bè',
  'Kỹ năng vượt qua khủng hoảng',
] as const;

export const MOCK_ARTICLES: MockArticle[] = [
  {
    slug: 'vuot-qua-ap-luc-thi-cu',
    title: 'Vượt qua áp lực thi cử mà không kiệt sức',
    category: 'Áp lực học tập',
    summary:
      'Cách chia nhỏ mục tiêu ôn tập, giữ nhịp ngủ đều đặn và giảm cảm giác quá tải trước mỗi kỳ kiểm tra.',
    readTime: '4 phút đọc',
    featured: true,
    accentColor: '#A4C3B2',
    content: [
      'Khi kỳ thi đến gần, bộ não thường rơi vào trạng thái báo động liên tục, khiến bạn cảm thấy học mãi không vào hoặc dễ cáu gắt.',
      'Hãy thử quy tắc 25/5: tập trung 25 phút cho một chủ đề nhỏ, sau đó đứng dậy vươn vai hoặc uống nước 5 phút. Việc hoàn thành từng phần nhỏ giúp não bộ nhận tín hiệu an toàn.',
      'Nếu bạn thấy tim đập nhanh hoặc khó thở khi nghĩ đến điểm số, hãy hít vào 4 giây, giữ 4 giây và thở ra chậm trong 6 giây. Bạn không đơn độc—hãy chia sẻ với thầy cô hoặc chuyên viên tâm lý khi cần.',
    ],
  },
  {
    slug: 'hieu-ve-cam-xuc-lo-au',
    title: 'Hiểu về cảm xúc lo âu tuổi học trò',
    category: 'Cảm xúc & Bản thân',
    summary:
      'Lo âu không phải là yếu đuối; đó là tín hiệu cơ thể nhắc bạn cần được nghỉ ngơi và lắng nghe.',
    readTime: '3 phút đọc',
    accentColor: '#F6BD60',
    content: [
      'Ai cũng có những ngày cảm thấy bồn chồn, lo lắng không rõ nguyên nhân. Điều quan trọng là nhận diện cảm xúc thay vì tự trách bản thân.',
      'Viết ra 3 điều khiến bạn bận tâm nhất lúc này lên giấy thường giúp giảm bớt sự rối bời trong đầu.',
    ],
  },
  {
    slug: 'lang-nghe-va-chia-se-voi-ban-be',
    title: 'Khi cảm thấy khó hòa nhập với bạn bè',
    category: 'Gia đình & Bạn bè',
    summary:
      'Những bước nhỏ để kết nối lại với tập thể lớp mà vẫn giữ được ranh giới thoải mái cho bản thân.',
    readTime: '5 phút đọc',
    accentColor: '#6B9080',
    content: [
      'Không cần phải trở thành người hướng ngoại mới có thể có bạn tốt. Một lời hỏi thăm ngắn hoặc cùng tham gia một câu lạc bộ sở thích là khởi đầu nhẹ nhàng nhất.',
    ],
  },
  {
    slug: 'ky-thuat-tho-4-7-8',
    title: 'Kỹ thuật thở 4-7-8 giúp bình tĩnh trong 2 phút',
    category: 'Kỹ năng vượt qua khủng hoảng',
    summary:
      'Bài tập thở đơn giản bạn có thể áp dụng ngay tại bàn học hoặc trước khi vào phòng thi.',
    readTime: '2 phút đọc',
    accentColor: '#A4C3B2',
    content: [
      'Đặt một tay lên bụng, hít vào nhẹ nhàng bằng mũi trong 4 giây, giữ hơi 7 giây và thở ra chậm rãi qua miệng trong 8 giây.',
    ],
  },
  {
    slug: 'noi-chuyen-voi-bo-me-ve-ap-luc',
    title: 'Làm sao để nói với bố mẹ rằng mình đang mệt?',
    category: 'Gia đình & Bạn bè',
    summary:
      'Gợi ý cách mở lời chân thành để gia đình hiểu áp lực của bạn thay vì tranh cãi.',
    readTime: '4 phút đọc',
    accentColor: '#F6BD60',
    content: [
      'Hãy chọn thời điểm cả nhà đang thư giãn và dùng câu bắt đầu bằng "Con cảm thấy..." thay vì "Bố mẹ lúc nào cũng...".',
    ],
  },
  {
    slug: 'giac-ngu-va-suc-khoe-tinh-than',
    title: 'Giấc ngủ và sự phục hồi cảm xúc mỗi đêm',
    category: 'Cảm xúc & Bản thân',
    summary:
      'Tắt màn hình trước khi ngủ 30 phút giúp giảm căng thẳng và cải thiện trí nhớ ngày hôm sau.',
    readTime: '3 phút đọc',
    accentColor: '#6B9080',
    content: [
      'Thiếu ngủ khiến vùng não xử lý cảm xúc trở nên nhạy cảm hơn gấp đôi. Một giấc ngủ đủ 7–8 tiếng là liều thuốc tự nhiên tốt nhất.',
    ],
  },
];

export interface MockQuestion {
  id: string;
  prompt: string;
  isHighRisk?: boolean;
  options: Array<{ id: string; label: string; score: number }>;
}

export interface MockAssessment {
  id: string;
  title: string;
  description: string;
  duration: string;
  questionCount: number;
  questions: MockQuestion[];
}

export const MOCK_ASSESSMENTS: MockAssessment[] = [
  {
    id: 'dass-21-mini',
    title: 'Thang đo Lo âu - Trầm cảm - Stress (DASS-21)',
    description:
      'Đánh giá nhẹ nhàng mức độ căng thẳng, lo âu và tâm trạng trong 1 tuần qua.',
    duration: '5 phút',
    questionCount: 5,
    questions: [
      {
        id: 'q1',
        prompt: 'Trong tuần qua, bạn có thấy khó thư giãn hoặc dễ bị kích động không?',
        options: [
          { id: 'q1-0', label: 'Không đúng với tôi chút nào', score: 0 },
          { id: 'q1-1', label: 'Đúng với tôi phần nào / thỉnh thoảng', score: 1 },
          { id: 'q1-2', label: 'Đúng với tôi phần nhiều', score: 2 },
          { id: 'q1-3', label: 'Hoàn toàn đúng với tôi', score: 3 },
        ],
      },
      {
        id: 'q2',
        prompt: 'Bạn có cảm thấy lo lắng quá mức về việc học hoặc các mối quan hệ?',
        options: [
          { id: 'q2-0', label: 'Không đúng với tôi chút nào', score: 0 },
          { id: 'q2-1', label: 'Đúng với tôi phần nào / thỉnh thoảng', score: 1 },
          { id: 'q2-2', label: 'Đúng với tôi phần nhiều', score: 2 },
          { id: 'q2-3', label: 'Hoàn toàn đúng với tôi', score: 3 },
        ],
      },
      {
        id: 'q3',
        prompt: 'Bạn có thấy thiếu năng lượng, uể oải hoặc khó tập trung vào bài vở?',
        options: [
          { id: 'q3-0', label: 'Không đúng với tôi chút nào', score: 0 },
          { id: 'q3-1', label: 'Đúng với tôi phần nào / thỉnh thoảng', score: 1 },
          { id: 'q3-2', label: 'Đúng với tôi phần nhiều', score: 2 },
          { id: 'q3-3', label: 'Hoàn toàn đúng với tôi', score: 3 },
        ],
      },
      {
        id: 'q4',
        prompt: 'Bạn có cảm thấy buồn bã hoặc mất hứng thú với những điều từng yêu thích?',
        options: [
          { id: 'q4-0', label: 'Không đúng với tôi chút nào', score: 0 },
          { id: 'q4-1', label: 'Đúng với tôi phần nào / thỉnh thoảng', score: 1 },
          { id: 'q4-2', label: 'Đúng với tôi phần nhiều', score: 2 },
          { id: 'q4-3', label: 'Hoàn toàn đúng với tôi', score: 3 },
        ],
      },
      {
        id: 'q5',
        prompt: 'Bạn có từng có suy nghĩ muốn tự làm đau bản thân hoặc thấy cuộc sống vô nghĩa?',
        isHighRisk: true,
        options: [
          { id: 'q5-0', label: 'Không bao giờ', score: 0 },
          { id: 'q5-1', label: 'Hiếm khi', score: 1 },
          { id: 'q5-2', label: 'Thỉnh thoảng', score: 2 },
          { id: 'q5-3', label: 'Thường xuyên', score: 3 },
        ],
      },
    ],
  },
  {
    id: 'school-stress',
    title: 'Đánh giá Mức độ Căng thẳng Học đường',
    description:
      'Tìm hiểu xem áp lực bài tập, điểm số và kỳ vọng có đang ảnh hưởng đến giấc ngủ của bạn.',
    duration: '3 phút',
    questionCount: 5,
    questions: [
      {
        id: 's1',
        prompt: 'Bạn có thường xuyên thức khuya vì lo lắng bài tập hoặc kiểm tra?',
        options: [
          { id: 's1-0', label: 'Không bao giờ', score: 0 },
          { id: 's1-1', label: '1–2 ngày/tuần', score: 1 },
          { id: 's1-2', label: '3–4 ngày/tuần', score: 2 },
          { id: 's1-3', label: 'Hầu như mỗi ngày', score: 3 },
        ],
      },
      {
        id: 's2',
        prompt: 'Bạn có cảm thấy sợ hãi hoặc trống rỗng khi bước vào giờ kiểm tra?',
        options: [
          { id: 's2-0', label: 'Không', score: 0 },
          { id: 's2-1', label: 'Nhẹ', score: 1 },
          { id: 's2-2', label: 'Khá nhiều', score: 2 },
          { id: 's2-3', label: 'Rất nhiều', score: 3 },
        ],
      },
    ],
  },
];

export const MOCK_TIME_SLOTS = ['09:00', '10:30', '14:00', '15:30', '16:30'];
